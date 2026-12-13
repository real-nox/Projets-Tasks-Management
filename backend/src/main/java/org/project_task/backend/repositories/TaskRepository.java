package org.project_task.backend.repositories;

import org.project_task.backend.entities.Task;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface TaskRepository extends JpaRepository<Task, Long> {
    Optional<List<Task>> findByProjectId(Long project_id);
}
