package org.project_task.backend.services;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletResponse;
import org.project_task.backend.dto.AuthResponseDTO;
import org.project_task.backend.entities.User;
import org.project_task.backend.repositories.UserRepository;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.net.CookieManager;
import java.time.Duration;
import java.util.Map;

@Service
public class AuthService {
    final UserDetailsService userDetailsService;
    private final JwtService jwtService;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(UserDetailsService userDetailsService, JwtService jwtService, UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userDetailsService = userDetailsService;
        this.jwtService = jwtService;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public ResponseEntity<?> loginUserService(HttpServletResponse response, String email, String password) {
        User user = userRepository.findUsersByEmail(email).orElseGet(() -> null);

        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "Email/Password inccorrect"));
        }

        String hashedPwd = user.getPassword();
        boolean isSamePwd = passwordEncoder.matches(password, hashedPwd);

        if (!isSamePwd) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "Email/Password inccorrect"));
        }

        return createCookies(response, user);
    }

    public ResponseEntity<?> registerUserService(HttpServletResponse response, String email, String username, String password) {
        if (userRepository.existsByEmail(email)) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "Email already taken!"));
        }

        if (userRepository.existsByUsername(username)) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "Username already taken!"));
        }

        User user = new User();
        user.setEmail(email);
        user.setUsername(username);
        user.setPassword(passwordEncoder.encode(password));
        userRepository.save(user);

        return createCookies(response, user);
    }

    public ResponseEntity<?> logoutUserService(HttpServletResponse response) {
        CookieManager cookieManager = new CookieManager();

        cookieManager.getCookieStore().removeAll();

        response.addHeader(HttpHeaders.SET_COOKIE, expireCookies("ssid").toString());
        response.addHeader(HttpHeaders.SET_COOKIE, expireCookies("ssidR").toString());

        return ResponseEntity
                .status(HttpStatus.OK)
                .body(Map.of("success", true, "error", "null"));
    }

    public ResponseCookie expireCookies(String name) {
        return ResponseCookie.from(name, "")
                .httpOnly(true)
                .secure(true)
                .path("/")
                .sameSite("Lax")
                .maxAge(0)
                .build();
    }

    public ResponseEntity<?> createCookies(HttpServletResponse response, User user) {

        var accessToken = jwtService.generateAccessToken(user);
        var refreshToken = jwtService.generateRefreshToken(user);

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
                .body(new AuthResponseDTO(true, accessToken, refreshToken));
    }
}
