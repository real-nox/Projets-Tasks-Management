package org.project_task.backend.services;

import io.jsonwebtoken.Claims;
import jakarta.servlet.http.HttpServletResponse;
import org.project_task.backend.dto.AuthResponseDTO;
import org.project_task.backend.dto.UserResponse;
import org.project_task.backend.entities.Organization;
import org.project_task.backend.entities.OrganizationUser;
import org.project_task.backend.entities.User;
import org.project_task.backend.entities.enums.ROLES;
import org.project_task.backend.repositories.OrganizationUserRepository;
import org.project_task.backend.repositories.UserRepository;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.net.CookieManager;
import java.time.Duration;
import java.util.Comparator;
import java.util.List;
import java.util.Map;

@Service
public class AuthService {
    final UserDetailsService userDetailsService;
    private final JwtService jwtService;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final OrganizationUserRepository organizationUserRepository;
    private final VerifyTokenService verifyTokenService;

    public AuthService(UserDetailsService userDetailsService, JwtService jwtService, UserRepository userRepository, PasswordEncoder passwordEncoder, OrganizationUserRepository organizationUserRepository, VerifyTokenService verifyTokenService) {
        this.userDetailsService = userDetailsService;
        this.jwtService = jwtService;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.organizationUserRepository = organizationUserRepository;
        this.verifyTokenService = verifyTokenService;
    }

    public ResponseEntity<?> getUserService(String accessCookie) {
        System.out.println(accessCookie);
        Claims claims = jwtService.parse(accessCookie);
        long idUser = jwtService.extractId(claims.getSubject());
        System.out.println(idUser);
        User u = userRepository.findUsersById(idUser).orElse(null);

        System.out.println(u);
        if (u == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("success", false, "error", "Unfound User"));
        }
        // TODO: Order by visited_at
        List<OrganizationUser> organizationUserList = organizationUserRepository.findByUser(u).stream()
                .sorted(Comparator.comparing(OrganizationUser::getCreatedAt).reversed()).toList();

        ROLES roles = ROLES.EMPLOYEE;
        Long id_org = null;
        if (!organizationUserList.isEmpty()) {

            OrganizationUser organizationUser = organizationUserList.getFirst();
            Organization organization = organizationUser.getOrganization();

            id_org = organization.getId();
            roles = organizationUser.getRole();
            System.out.println(id_org + " \n" + u);
        }

        UserResponse userResponse = new UserResponse(u.getId(), u.getUsername(), u.getEmail(), id_org, roles, u.getIsActivated());
        System.out.println(userResponse);
        return ResponseEntity.ok().body(userResponse);
    }

    public ResponseEntity<?> loginUserService(HttpServletResponse response, String email, String password) {
        User user = userRepository.findUsersByEmail(email).orElse(null);

        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("success", false, "error", "Email/Password inccorrect"));
        }

        String hashedPwd = user.getPassword();
        boolean isSamePwd = passwordEncoder.matches(password, hashedPwd);

        if (!isSamePwd) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("success", false, "error", "Email/Password inccorrect"));
        }

        return createCookies(response, user);
    }

    public ResponseEntity<?> registerUserService(HttpServletResponse response, String email, String username, String password) {
        if (userRepository.existsByEmail(email)) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("success", false, "error", "Email already taken!"));
        }

        if (userRepository.existsByUsername(username)) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("success", false, "error", "Username already taken!"));
        }

        User user = new User();
        user.setEmail(email);
        user.setUsername(username);
        user.setPassword(passwordEncoder.encode(password));
        userRepository.save(user);

        verifyTokenService.createToken(user);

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

    public User getUser(@AuthenticationPrincipal UserDetails details) {
        long user_id = Long.parseLong(details.getUsername());
        return userRepository.findUsersById(user_id).orElse(null);
    }
}
