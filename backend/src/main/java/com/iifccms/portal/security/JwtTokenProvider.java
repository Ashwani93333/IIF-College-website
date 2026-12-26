package com.iifccms.portal.security;

import io.jsonwebtoken.*;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import jakarta.annotation.PostConstruct;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.security.SecureRandom;
import java.util.Base64;
import java.util.Date;
import java.util.stream.Collectors;

@Slf4j
@Component
public class JwtTokenProvider {

    /**
     * The signing key that used to be committed to source control. It is treated
     * as insecure: if it is still configured, an ephemeral random key is
     * generated for this run instead of trusting a publicly known secret.
     */
    private static final String INSECURE_DEFAULT_SECRET =
            "404E635266556A586E3272357538782F4njfskjfns13F4428472B4B6250645367566B5970";

    @Value("${jwt.secret}")
    private String jwtSecret;

    @Value("${jwt.access-token-expiration-ms:86400000}")
    private long jwtExpirationDate;

    @PostConstruct
    void initializeSigningKey() {
        if (jwtSecret == null
                || jwtSecret.isBlank()
                || INSECURE_DEFAULT_SECRET.equals(jwtSecret.trim())) {
            byte[] randomKey = new byte[64];
            new SecureRandom().nextBytes(randomKey);
            jwtSecret = Base64.getEncoder().encodeToString(randomKey);
            log.warn("SECURITY: JWT_SECRET is not configured (or still the public default). "
                    + "Generated an ephemeral signing key for this run. Set the JWT_SECRET "
                    + "environment variable to keep sessions valid across restarts.");
        }
    }

    private SecretKey key() {
        try {
            byte[] decoded = Decoders.BASE64.decode(jwtSecret);
            if (decoded.length >= 32) {
                return Keys.hmacShaKeyFor(decoded);
            }
        } catch (Exception ignored) {
            // Fall back to raw UTF-8 bytes if jwtSecret is not Base64-encoded
        }
        return Keys.hmacShaKeyFor(jwtSecret.getBytes(StandardCharsets.UTF_8));
    }

    public String generateToken(Authentication authentication) {
        String username = authentication.getName();
        Date currentDate = new Date();
        Date expireDate = new Date(currentDate.getTime() + jwtExpirationDate);

        String roles = authentication.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .collect(Collectors.joining(","));

        return Jwts.builder()
                .subject(username)
                .claim("roles", roles)
                .issuedAt(currentDate)
                .expiration(expireDate)
                .signWith(key())
                .compact();
    }

    public String getUsername(String token) {
        Claims claims = Jwts.parser()
                .verifyWith(key())
                .build()
                .parseSignedClaims(token)
                .getPayload();
        return claims.getSubject();
    }

    public boolean validateToken(String token) {
        try {
            Jwts.parser()
                    .verifyWith(key())
                    .build()
                    .parseSignedClaims(token);
            return true;
        } catch (MalformedJwtException | ExpiredJwtException | UnsupportedJwtException | IllegalArgumentException e) {
            return false;
        }
    }
}
