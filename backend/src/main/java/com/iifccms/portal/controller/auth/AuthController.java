package com.iifccms.portal.controller.auth;

import com.iifccms.portal.dto.auth.AuthResponse;
import com.iifccms.portal.dto.auth.LoginRequest;
import com.iifccms.portal.service.auth.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest loginRequest) {
        AuthResponse response = authService.login(loginRequest);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/me")
    public ResponseEntity<AuthResponse> getCurrentUser() {
        AuthResponse user = authService.getCurrentUser();
        return ResponseEntity.ok(user);
    }

    @GetMapping("/status")
    public ResponseEntity<?> getStatus() {
        return ResponseEntity.ok(Map.of(
            "status", "UP",
            "service", "IIFCCMS Authentication Service",
            "security", "Spring Security 6 with Stateless JWT"
        ));
    }
}
