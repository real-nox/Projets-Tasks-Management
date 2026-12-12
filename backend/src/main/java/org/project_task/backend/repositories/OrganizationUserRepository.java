package org.project_task.backend.repositories;

import org.project_task.backend.entities.OrganizationUser;
import org.project_task.backend.entities.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface OrganizationUserRepository extends JpaRepository<OrganizationUser, Integer> {
    List<OrganizationUser> findByUser(User user);
    Optional<OrganizationUser> findByUserIdAndOrganizationId(Long user_id, Long org_id);
}
