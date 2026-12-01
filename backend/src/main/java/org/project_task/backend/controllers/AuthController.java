package org.project_task.backend.controllers;

import io.jsonwebtoken.Claims;
import jakarta.servlet.http.HttpServletResponse;
import org.project_task.backend.dto.LoginDTO;
import org.project_task.backend.dto.RegisterDTO;
import org.project_task.backend.dto.UserResponse;
import org.project_task.backend.entities.Users;
import org.project_task.backend.repositories.UserRepository;
import org.project_task.backend.services.AuthService;
import org.project_task.backend.services.JwtService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth/")
public class AuthController {
    private final AuthService authService;
    private final JwtService jwtService;
    private final UserRepository userRepository;

    public AuthController(AuthService authService, JwtService jwtService, UserRepository userRepository) {
        this.authService = authService;
        this.jwtService = jwtService;
        this.userRepository = userRepository;
    }

    @PostMapping("/me")
    public ResponseEntity<UserResponse> getUser(@CookieValue("ssid") String accessCookie) {
        System.out.println(accessCookie);
        Claims claims = jwtService.parse(accessCookie);
        long idUser = jwtService.extractId(claims.getSubject());
        System.out.println(idUser);
        Users u = userRepository.findUsersById(idUser).orElseThrow();

        System.out.println(u);
        /*id: number
        username: string
        email: string
        id_org: number,
                role: Role,*/
        UserResponse userResponse = new UserResponse(u.getId(),u.getUsername(),u.getEmail(),u.getIdOrg(),u.getRole());
        System.out.println(userResponse);
        return ResponseEntity.ok().body(userResponse);
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginUser(HttpServletResponse response, @RequestBody LoginDTO requestBody) {
        System.out.println(requestBody);

        String email = requestBody.email().trim().toLowerCase();
        String password = requestBody.password();

        return authService.loginUserService(response, email, password);
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(HttpServletResponse response, @RequestBody RegisterDTO requestBody) {
        System.out.println(requestBody);

        String email = requestBody.email().trim().toLowerCase();
        String username = requestBody.username().trim().toLowerCase();
        String password = requestBody.password();

        System.out.println(email + username + password);

        return authService.registerUserService(response, email, username, password);
    }

    @PostMapping("/refresh")
    public ResponseEntity<?> refreshUser() {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of("success", true));
    }
}
