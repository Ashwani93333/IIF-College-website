package com.iifccms.portal;
import com.iifccms.portal.entity.auth.Role;
import com.iifccms.portal.entity.auth.User;
import com.iifccms.portal.repository.auth.RoleRepository;
import com.iifccms.portal.repository.auth.UserRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.scheduling.annotation.EnableAsync;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.util.StringUtils;

import java.security.SecureRandom;
import java.util.Set;

/**
 * Main Entry Point for IIF College of Commerce and Management Studies Backend API.
 * Powered by Java 21 LTS & Spring Boot 3.x.
 */
@Slf4j
@SpringBootApplication
@EnableAsync
public class PortalApplication {

    /** Previous default passwords migrated automatically when updating to the current default. */
    private static final String LEGACY_DEFAULT_PASSWORD = "Admin@IIFCCMS2026!";
    private static final String LEGACY_ADMIN_PASSWORD = "Admin@123";
    private static final String PASSWORD_CHARS =
            "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%^&*";

    @Value("${app.admin.username:admin}")
    private String adminUsername;

    @Value("${app.admin.email:adminiifccms2016@gmail.com}")
    private String adminEmail;

    @Value("${app.admin.initial-password:admin@123}")
    private String configuredAdminPassword;

    @Value("${app.admin.reset-password-on-startup:false}")
    private boolean resetPasswordOnStartup;

    public static void main(String[] args) {
        SpringApplication.run(PortalApplication.class, args);
    }

    @Bean
    public CommandLineRunner initDefaultAdmin(
            UserRepository userRepository,
            RoleRepository roleRepository,
            PasswordEncoder passwordEncoder) {
        return args -> {
            Role superAdminRole = roleRepository.findByName("ROLE_SUPER_ADMIN")
                    .orElseGet(() -> roleRepository.save(Role.builder().name("ROLE_SUPER_ADMIN").build()));

            userRepository.findByUsername(adminUsername).ifPresentOrElse(
                user -> {
                    boolean changed = false;

                    // Keep the configured administrator email in sync.
                    if (StringUtils.hasText(adminEmail) && !adminEmail.equalsIgnoreCase(user.getEmail())) {
                        boolean emailFree = userRepository.findByEmail(adminEmail)
                                .map(existing -> existing.getId().equals(user.getId()))
                                .orElse(true);
                        if (emailFree) {
                            user.setEmail(adminEmail);
                            changed = true;
                        } else {
                            log.warn("SECURITY: admin email '{}' is already used by another account; keeping '{}'.",
                                    adminEmail, user.getEmail());
                        }
                    }

                    if (StringUtils.hasText(configuredAdminPassword)) {
                        boolean isLegacyPassword = passwordEncoder.matches(LEGACY_DEFAULT_PASSWORD, user.getPassword())
                                || passwordEncoder.matches(LEGACY_ADMIN_PASSWORD, user.getPassword());
                        // Only apply configured initial password on legacy migration or explicit reset flag,
                        // so a password changed by the admin inside the Admin Panel is never overwritten.
                        if ((resetPasswordOnStartup || isLegacyPassword)
                                && !passwordEncoder.matches(configuredAdminPassword, user.getPassword())) {
                            user.setPassword(passwordEncoder.encode(configuredAdminPassword));
                            changed = true;
                            log.info("Admin password initialized/migrated from app.admin.initial-password.");
                        }
                    } else if (passwordEncoder.matches(LEGACY_DEFAULT_PASSWORD, user.getPassword())) {
                        // One-time migration away from the previously published password.
                        String newPassword = generatePassword();
                        user.setPassword(passwordEncoder.encode(newPassword));
                        changed = true;
                        log.warn("SECURITY: legacy default admin password detected and replaced.");
                        log.warn("SECURITY: New one-time admin password for user '{}': {}", adminUsername, newPassword);
                        log.warn("SECURITY: Set ADMIN_INITIAL_PASSWORD to control this password, then restart.");
                    }

                    if (!user.isActive()) {
                        user.setActive(true);
                        changed = true;
                    }
                    boolean hasSuperAdmin = user.getRoles().stream()
                            .anyMatch(role -> "ROLE_SUPER_ADMIN".equals(role.getName()));
                    if (!hasSuperAdmin) {
                        user.getRoles().add(superAdminRole);
                        changed = true;
                    }
                    if (changed) {
                        userRepository.save(user);
                    }
                },
                () -> {
                    boolean generated = !StringUtils.hasText(configuredAdminPassword);
                    String password = generated ? generatePassword() : configuredAdminPassword;
                    User admin = User.builder()
                            .username(adminUsername)
                            .email(adminEmail)
                            .password(passwordEncoder.encode(password))
                            .fullName("IIFCCMS System Administrator")
                            .active(true)
                            .roles(Set.of(superAdminRole))
                            .build();
                    userRepository.save(admin);
                    if (generated) {
                        log.warn("SECURITY: created default admin '{}' with generated password: {}", adminUsername, password);
                        log.warn("SECURITY: set the ADMIN_INITIAL_PASSWORD environment variable to control this password.");
                    } else {
                        log.info("Default admin account '{}' created using the configured initial password.", adminUsername);
                    }
                }
            );
        };
    }

    private static String generatePassword() {
        SecureRandom random = new SecureRandom();
        StringBuilder builder = new StringBuilder(18);
        for (int i = 0; i < 18; i++) {
            builder.append(PASSWORD_CHARS.charAt(random.nextInt(PASSWORD_CHARS.length())));
        }
        return builder.toString();
    }
}
