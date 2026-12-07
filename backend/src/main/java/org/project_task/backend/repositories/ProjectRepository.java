package org.project_task.backend.repositories;

import org.project_task.backend.entities.Project;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProjectRepository extends JpaRepository<Project, Integer> {
    List<Project> findAllByOrganizationId(Long organization_id);
}
