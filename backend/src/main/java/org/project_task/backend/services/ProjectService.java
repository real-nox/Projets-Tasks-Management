package org.project_task.backend.services;

import org.project_task.backend.dto.CurrentOrganizationDTO;
import org.project_task.backend.entities.*;
import org.project_task.backend.repositories.OrganizationUserRepository;
import org.project_task.backend.repositories.ProjectRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProjectService {
    private final AuthService authService;
    private final ProjectRepository projectRepository;
    private final OrganizationUserRepository organizationUserRepository;

    public ProjectService(AuthService authService, ProjectRepository projectRepository, OrganizationUserRepository organizationUserRepository) {
        this.authService = authService;
        this.projectRepository = projectRepository;
        this.organizationUserRepository = organizationUserRepository;
    }

    public ResponseEntity<?> getProjectsService(CurrentOrganizationDTO organizationDTO, @AuthenticationPrincipal UserDetails details) {
        User user = authService.getUser(details);

        //Existence in organization
        OrganizationUser orgMember = organizationUserRepository
                .findByUserIdAndOrganizationId(organizationDTO.user_id(), organizationDTO.org_id())
                .orElse(null);

        if (orgMember == null) return ResponseEntity.notFound().build();

        //Projects
        List<Project> projects = orgMember.getRole().highAuthority()
                ? projectRepository.findAllByOrganizationId(organizationDTO.org_id())
                : projectRepository.findVisibleToMember(user.getId(), organizationDTO.org_id());

        System.out.println(projects);
        return ResponseEntity.ok(projects);
    }
}
