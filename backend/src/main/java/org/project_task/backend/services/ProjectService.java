package org.project_task.backend.services;

import org.project_task.backend.dto.CurrentOrganizationDTO;
import org.project_task.backend.entities.Organization;
import org.project_task.backend.entities.OrganizationUser;
import org.project_task.backend.entities.Project;
import org.project_task.backend.entities.User;
import org.project_task.backend.repositories.OrganizationRepository;
import org.project_task.backend.repositories.OrganizationUserRepository;
import org.project_task.backend.repositories.ProjectRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProjectService {
    private final AuthService authService;
    private final OrganizationRepository organizationRepository;
    private final ProjectRepository projectRepository;
    private final OrganizationUserRepository organizationUserRepository;

    public ProjectService(AuthService authService, OrganizationRepository organizationRepository, ProjectRepository projectRepository, OrganizationUserRepository organizationUserRepository) {
        this.authService = authService;
        this.organizationRepository = organizationRepository;
        this.projectRepository = projectRepository;
        this.organizationUserRepository = organizationUserRepository;
    }

    public ResponseEntity<?> getProjectsService(CurrentOrganizationDTO organizationDTO, @AuthenticationPrincipal UserDetails details) {
        User user = authService.getUser(details);

        if (user == null) return ResponseEntity.notFound().build();

        Optional<Organization> organization = organizationRepository.findById(organizationDTO.id());
        if (organization.isEmpty()) return  ResponseEntity.notFound().build();

        System.out.println(organization + " " + organizationDTO);
        OrganizationUser orgUser = (OrganizationUser) organizationUserRepository.findByUser(user)
                .stream()
                .filter(ogUser -> {
                    System.out.println(ogUser);
                    return ogUser.getOrganization().getId().equals(organizationDTO.id());
                })
                .findFirst()
                .orElse(null);

        if (orgUser == null) return ResponseEntity.notFound().build();

        List<Project> projects = projectRepository.findAllByOrganizationId(orgUser.getOrganization().getId());
        System.out.println(projects + " " + orgUser);
        return  ResponseEntity.ok(projects);
    }
}
