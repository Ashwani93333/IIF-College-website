package com.iifccms.portal;

import com.iifccms.portal.entity.auth.Role;
import com.iifccms.portal.entity.auth.User;
import com.iifccms.portal.repository.auth.RoleRepository;
import com.iifccms.portal.repository.auth.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Set;

/**
 * Main Entry Point for IIF College of Commerce and Management Studies Backend API.
 * Powered by Java 21 LTS & Spring Boot 3.x.
 */
@SpringBootApplication
public class PortalApplication {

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

            userRepository.findByUsername("admin").ifPresentOrElse(
                user -> {
                    user.setPassword(passwordEncoder.encode("Admin@IIFCCMS2026!"));
                    user.setActive(true);
                    user.getRoles().add(superAdminRole);
                    userRepository.save(user);
                    System.out.println("Super Admin verified and password hashed successfully.");
                },
                () -> {
                    User admin = User.builder()
                            .username("admin")
                            .email("admin@iifccms.edu.in")
                            .password(passwordEncoder.encode("Admin@IIFCCMS2026!"))
                            .fullName("IIFCCMS System Administrator")
                            .active(true)
                            .roles(Set.of(superAdminRole))
                            .build();
                    userRepository.save(admin);
                    System.out.println("Super Admin created successfully.");
                }
            );
            System.out.println("Default administrative accounts initialized and verified.");
        };
    }
}
