package org.project_task.backend.controllers;

import org.project_task.backend.dto.CreateOrganizationDTO;
import org.project_task.backend.dto.CurrentOrganizationDTO;
import org.project_task.backend.dto.OrgDashboardDTO;
import org.project_task.backend.dto.OrganizationResponseDTO;
import org.project_task.backend.entities.Organization;
import org.project_task.backend.entities.Project;
import org.project_task.backend.entities.User;
import org.project_task.backend.entities.OrganizationUser;
import org.project_task.backend.entities.enums.ROLES;
import org.project_task.backend.repositories.OrganizationRepository;
import org.project_task.backend.repositories.OrganizationUserRepository;
import org.project_task.backend.repositories.UserRepository;
import org.project_task.backend.services.OrganizationService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/organization")
public class OrganizationController {
    private final OrganizationService organizationService;

    public OrganizationController(OrganizationService organizationService) {
        this.organizationService = organizationService;
    }

    @GetMapping("/")
    public ResponseEntity<?> getOrganizations(@AuthenticationPrincipal UserDetails details) {
        return organizationService.getOrganizationsService(details);
    }

    @PostMapping("/create")
    public ResponseEntity<OrganizationResponseDTO> createOrganization(@RequestBody CreateOrganizationDTO requestBody, @AuthenticationPrincipal UserDetails details) {
        return organizationService.createOrganizationService(requestBody.name(), requestBody.slang(), details);
    }

    //PROJECTS
    @PostMapping("/projects")
    public ResponseEntity<?> getProjects(@RequestBody CurrentOrganizationDTO requestBody, @AuthenticationPrincipal UserDetails details) {
        return organizationService.getProjectsService(requestBody, details);
    }
}
