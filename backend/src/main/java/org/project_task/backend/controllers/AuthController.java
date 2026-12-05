package org.project_task.backend.controllers;

import io.jsonwebtoken.Claims;
import jakarta.servlet.http.HttpServletResponse;
import org.project_task.backend.dto.LoginDTO;
import org.project_task.backend.dto.RegisterDTO;
import org.project_task.backend.dto.UserResponse;
import org.project_task.backend.entities.Organization;
import org.project_task.backend.entities.OrganizationUser;
import org.project_task.backend.entities.User;
import org.project_task.backend.entities.enums.ROLES;
import org.project_task.backend.repositories.OrganizationUserRepository;
import org.project_task.backend.repositories.UserRepository;
import org.project_task.backend.services.AuthService;
import org.project_task.backend.services.JwtService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final AuthService authService;
    private final JwtService jwtService;
    private final UserRepository userRepository;
    private final OrganizationUserRepository organizationUserRepository;

    public AuthController(AuthService authService, JwtService jwtService, UserRepository userRepository, OrganizationUserRepository organizationUserRepository) {
        this.authService = authService;
        this.jwtService = jwtService;
        this.userRepository = userRepository;
        this.organizationUserRepository = organizationUserRepository;
    }

    @GetMapping("/me")
    public ResponseEntity<UserResponse> getUser(@CookieValue("ssid") String accessCookie) {
        System.out.println(accessCookie);
        Claims claims = jwtService.parse(accessCookie);
        long idUser = jwtService.extractId(claims.getSubject());
        System.out.println(idUser);
        User u = userRepository.findUsersById(idUser).orElseThrow();

        // TODO: Order by visited_at
        List<OrganizationUser> organizationUserList = organizationUserRepository.findByUser(u).stream()
                .sorted(Comparator.comparing(OrganizationUser::getCreatedAt).reversed()).collect(Collectors.toList());

        if (organizationUserList.isEmpty()) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }

        OrganizationUser organizationUser = organizationUserList.getFirst();
        Organization organization = organizationUser.getOrganization();

        Long id_org = organization.getId();
        ROLES roles = organizationUser.getRole();
        System.out.println(id_org + " \n" + u);

        UserResponse userResponse = new UserResponse(u.getId(),u.getUsername(),u.getEmail(), id_org, roles);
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

    @PostMapping("/logout")
    public ResponseEntity<?> logoutUser(HttpServletResponse response) {
        return authService.logoutUserService(response);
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
