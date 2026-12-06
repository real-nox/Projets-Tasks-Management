package org.project_task.backend.repositories;

import org.project_task.backend.entities.User;
import org.project_task.backend.entities.VerifyToken;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface VerifyTokenRepository extends JpaRepository<VerifyToken, String> {
    List<VerifyToken> getVerifyTokensByUser(User user);
    VerifyToken getVerifyTokensByCode(Integer code);
}
