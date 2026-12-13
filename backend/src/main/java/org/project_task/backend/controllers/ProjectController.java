package org.project_task.backend.controllers;

import org.project_task.backend.dto.CurrentOrganizationDTO;
import org.project_task.backend.services.ProjectService;
import org.springframework.data.crossstore.ChangeSetPersister;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/organization/projects")
public class ProjectController {
    private final ProjectService projectService;

    public ProjectController(ProjectService projectService) {
        this.projectService = projectService;
    }

    //PROJECTS
    @PostMapping("/")
    public ResponseEntity<?> getProjects(@RequestBody CurrentOrganizationDTO requestBody, @AuthenticationPrincipal UserDetails details) {
        return projectService.getProjectsService(requestBody, details);
    }

    @PostMapping("/{id}")
    public ResponseEntity<?> getProjectById(@PathVariable Long id, @AuthenticationPrincipal UserDetails details) throws ChangeSetPersister.NotFoundException {
        return projectService.getProjectService(id, details);
    }
}
