package org.project_task.backend.repositories;

import org.project_task.backend.entities.Project;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProjectRepository extends JpaRepository<Project, Integer> {
    List<Project> findAllByOrganizationId(Long organization_id);

    Optional<Project> findById(Long id);

    @Query("select mp.project from ProjectMember mp where mp.user.id = :user_id and mp.project.organization.id = :org_id")
    List<Project> findVisibleToMember(@Param("user_id") Long userId, @Param("org_id") Long org_id);
}
