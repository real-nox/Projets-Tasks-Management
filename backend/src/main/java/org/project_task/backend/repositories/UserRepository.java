package org.project_task.backend.repositories;

import org.project_task.backend.entities.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Integer> {
    Optional<User> findUsersById (Long id);
    Optional<User> findUsersByEmail(String email);
    Optional<User> findUsersByUsername(String username);
    boolean existsByEmail(String email);
    boolean existsByUsername(String username);
}
