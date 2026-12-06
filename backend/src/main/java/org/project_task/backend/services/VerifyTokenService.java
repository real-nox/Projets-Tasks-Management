package org.project_task.backend.services;

import org.project_task.backend.entities.User;
import org.project_task.backend.entities.VerifyToken;
import org.project_task.backend.repositories.UserRepository;
import org.project_task.backend.repositories.VerifyTokenRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Map;

@Service
public class VerifyTokenService {
    private final VerifyTokenRepository verifyTokenRepository;
    private final UserRepository userRepository;
    private final EmailSenderService emailSenderService;

    public VerifyTokenService(VerifyTokenRepository verifyTokenRepository, UserRepository userRepository, EmailSenderService emailSenderService) {
        this.verifyTokenRepository = verifyTokenRepository;
        this.userRepository = userRepository;
        this.emailSenderService = emailSenderService;
    }

    public void createToken(User u) {
        List<VerifyToken> verifyTokenList = verifyTokenRepository.getVerifyTokensByUser(u);

        if (!verifyTokenList.isEmpty()) {
            for (VerifyToken old : verifyTokenList) {
                old.setExpiresAt(Instant.now().truncatedTo(ChronoUnit.SECONDS));
            }
        }

        SecureRandom secureRandom = new SecureRandom();
        Instant now = Instant.now();

        int secure6Digits = 100000 + secureRandom.nextInt(900000);

        VerifyToken token = new VerifyToken();
        token.setUser(u);
        token.setExpiresAt(now.plus(15, ChronoUnit.MINUTES));
        token.setCode(secure6Digits);
        verifyTokenRepository.save(token);

        emailSenderService.setSenderEmail(u.getEmail(), "Le code est :\n" + token.getCode());

    }

    public ResponseEntity<?> verifyUser(@AuthenticationPrincipal UserDetails details, Integer code) {
        User u = userRepository.findUsersById(Long.valueOf(details.getUsername())).orElse(null);

        if (u == null) {
            return ResponseEntity.notFound().build();
        }

        VerifyToken verifyToken = verifyTokenRepository.getVerifyTokensByCode(code);

        if (!verifyToken.getUser().getId().equals(u.getId())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
        
        if (isCodeExpired(verifyToken)) {
            return ResponseEntity.badRequest().build();
        }

        u.setIsActivated(true);
        verifyToken.setExpiresAt(Instant.now().truncatedTo(ChronoUnit.SECONDS));
        userRepository.save(u);
        verifyTokenRepository.save(verifyToken);

        return ResponseEntity.ok().body(Map.of("success", true, "error", ""));
    }

    public ResponseEntity<?> resendCodeService(@AuthenticationPrincipal UserDetails details) {
        User u = userRepository.findUsersById(Long.valueOf(details.getUsername())).orElse(null);

        if (u == null) {
            return ResponseEntity.notFound().build();
        }

        createToken(u);

        return ResponseEntity.ok().body(Map.of("success", true, "error", ""));
    }

    public boolean isCodeExpired(VerifyToken verifyToken) {
        return verifyToken.getExpiresAt().isBefore(Instant.now().truncatedTo(ChronoUnit.SECONDS));
    }
}
