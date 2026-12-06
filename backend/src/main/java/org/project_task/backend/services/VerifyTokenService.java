package org.project_task.backend.services;

import org.project_task.backend.entities.User;
import org.project_task.backend.entities.VerifyToken;
import org.project_task.backend.repositories.VerifyTokenRepository;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
public class VerifyTokenService {
    private final VerifyTokenRepository verifyTokenRepository;

    public VerifyTokenService(VerifyTokenRepository verifyTokenRepository) {
        this.verifyTokenRepository = verifyTokenRepository;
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

    }
}
