package org.project_task.backend.controllers;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.project_task.backend.dto.AuthResponseDTO;
import org.project_task.backend.dto.LoginDTO;
import org.project_task.backend.dto.RegisterDTO;
import org.project_task.backend.entities.Users;
import org.project_task.backend.repositories.UserRepository;
import org.project_task.backend.services.JwtService;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.time.Duration;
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
    public ResponseEntity<?> loginUser(HttpServletResponse response, @RequestBody RegisterDTO requestBody) {
        System.out.println(requestBody);

        String email = requestBody.email().trim().toLowerCase();
        String password = requestBody.password();

        System.out.println(email + password);

        Users user = userRepository.findUsersByEmail(email).orElseGet(() -> null);

        if (user == null) {
            return ResponseEntity.notFound().build();
        }

        String hashedPwd = user.getPassword();
        boolean isSamePwd = passwordEncoder.matches(password, hashedPwd);

        if (!isSamePwd) {
            return ResponseEntity.badRequest().build();
        }

        UserDetails details = userDetailsService.loadUserByUsername(user.getUsername());
        var accessToken = jwtService.generateAccessToken(details);
        var refreshToken = jwtService.generateRefreshToken(details);
        //Cookie

        ResponseCookie cookie = ResponseCookie.from("ssid", accessToken)
                .httpOnly(true)
                .secure(true)
                .path("/")
                .sameSite("Lax")
                .maxAge(Duration.ofMinutes(15))
                .build();

        ResponseCookie cookieRefresh = ResponseCookie.from("ssidR", refreshToken)
                .httpOnly(true)
                .secure(true)
                .path("/api/auth/refresh")
                .sameSite("Lax")
                .maxAge(Duration.ofDays(30))
                .build();

        response.addHeader(HttpHeaders.SET_COOKIE, cookie.toString());
        response.addHeader(HttpHeaders.SET_COOKIE, cookieRefresh.toString());

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(new AuthResponseDTO(true, accessToken, refreshToken, user));
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(HttpServletResponse response, @RequestBody RegisterDTO requestBody) {
        System.out.println(requestBody);

        String email = requestBody.email().trim().toLowerCase();
        String username = requestBody.username().trim().toLowerCase();

        System.out.println(email + username);
        if (userRepository.existsByEmail(email)) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "Email already taken!"));
        }

        if (userRepository.existsByUsername(username)) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "Username already taken!"));
        }

        Users user = new Users();
        user.setEmail(email);
        user.setUsername(username);
        user.setPassword(passwordEncoder.encode(requestBody.password()));
        userRepository.save(user);

        UserDetails details = userDetailsService.loadUserByUsername(user.getUsername());
        var accessToken = jwtService.generateAccessToken(details);
        var refreshToken = jwtService.generateRefreshToken(details);
        //Cookie

        ResponseCookie cookie = ResponseCookie.from("ssid", accessToken)
                .httpOnly(true)
                .secure(true)
                .path("/")
                .sameSite("Lax")
                .maxAge(Duration.ofMinutes(15))
                .build();

        ResponseCookie cookieRefresh = ResponseCookie.from("ssidR", refreshToken)
                .httpOnly(true)
                .secure(true)
                .path("/api/auth/refresh")
                .sameSite("Lax")
                .maxAge(Duration.ofDays(30))
                .build();

        response.addHeader(HttpHeaders.SET_COOKIE, cookie.toString());
        response.addHeader(HttpHeaders.SET_COOKIE, cookieRefresh.toString());

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(new AuthResponseDTO(true, accessToken, refreshToken, user));
    }

    @PostMapping("/refresh")
    public ResponseEntity<?> refreshUser() {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of("success", true));
    }
}
