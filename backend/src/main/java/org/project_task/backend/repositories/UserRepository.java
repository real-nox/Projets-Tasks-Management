package org.project_task.backend.repositories;

import org.project_task.backend.entities.Users;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<Users, Integer> {
    Optional<Users> findUsersByEmail(String email);
    Optional<Users> findUsersByUsername(String username);
    Optional<Users> findUsersById (Long id);
    boolean existsByEmail(String email);
    boolean existsByUsername(String username);
}
