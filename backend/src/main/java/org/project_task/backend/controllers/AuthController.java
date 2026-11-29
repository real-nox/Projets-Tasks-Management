package org.project_task.backend.controllers;

import org.project_task.backend.dto.LoginDTO;
import org.project_task.backend.dto.RegisterDTO;
import org.project_task.backend.entities.Users;
import org.project_task.backend.repositories.UserRepository;
import org.project_task.backend.services.JwtService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth/")
public class AuthController {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final UserDetailsService userDetailsService;
    private final JwtService jwtService;

    public AuthController(UserRepository userRepository, PasswordEncoder passwordEncoder, UserDetailsService userDetailsService, JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.userDetailsService = userDetailsService;
        this.jwtService = jwtService;
    }

    @PostMapping("/login")
    public ResponseEntity<Users> loginUser(@RequestBody LoginDTO requestBody) {
        System.out.println(requestBody);
        if (requestBody.email() == null || requestBody.password() == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        Users user = userRepository.findUsersByEmail(requestBody.email()).orElse(null);

        if (user != null) {
            return ResponseEntity.ok().body(user);
        }

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody RegisterDTO requestBody) {
        System.out.println(requestBody);

        if (userRepository.existsByEmail(requestBody.email())) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "Email already taken!"));
        }

        Users user = new Users();
        user.setEmail(requestBody.email());
        user.setUsername(requestBody.username());
        user.setPassword(passwordEncoder.encode(requestBody.password()));
        userRepository.save(user);

        UserDetails details = userDetailsService.loadUserByUsername(user.getUsername());
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(Map.of("token", jwtService.generateToken(details)));
    }
}
