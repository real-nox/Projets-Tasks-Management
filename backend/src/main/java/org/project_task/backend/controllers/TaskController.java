package org.project_task.backend.controllers;

import org.project_task.backend.dto.StatusDTO;
import org.project_task.backend.services.TaskService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/project/task")
public class TaskController {
    private final TaskService taskService;

    public TaskController(TaskService taskService) {
        this.taskService = taskService;
    }

    @PatchMapping("/{id}")
    public ResponseEntity<?> updateProjectTask(@PathVariable Long id, @RequestBody StatusDTO status, @AuthenticationPrincipal UserDetails user) {
        return taskService.updateTaskService(id, status, user);
    }
}
