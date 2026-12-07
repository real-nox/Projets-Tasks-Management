package org.project_task.backend.services;

import org.project_task.backend.dto.CurrentOrganizationDTO;
import org.project_task.backend.dto.OrgDashboardDTO;
import org.project_task.backend.dto.OrganizationResponseDTO;
import org.project_task.backend.entities.Organization;
import org.project_task.backend.entities.OrganizationUser;
import org.project_task.backend.entities.Project;
import org.project_task.backend.entities.User;
import org.project_task.backend.entities.enums.ROLES;
import org.project_task.backend.repositories.OrganizationRepository;
import org.project_task.backend.repositories.OrganizationUserRepository;
import org.project_task.backend.repositories.ProjectRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class OrganizationService {
    private final OrganizationRepository organizationRepository;
    private final OrganizationUserRepository organizationUserRepository;
    private final AuthService authService;
    private final ProjectRepository projectRepository;

    public OrganizationService(OrganizationRepository organizationRepository, OrganizationUserRepository organizationUserRepository, AuthService authService, ProjectRepository projectRepository) {
        this.organizationRepository = organizationRepository;
        this.organizationUserRepository = organizationUserRepository;
        this.authService = authService;
        this.projectRepository = projectRepository;
    }


    public ResponseEntity<OrganizationResponseDTO> createOrganizationService(String orgName, String orgSlang, @AuthenticationPrincipal UserDetails details) {
        User current_user = authService.getUser(details);

        if (current_user == null) {
            return ResponseEntity.badRequest().build();
        }

        Organization newOrg = new Organization();
        newOrg.setName(orgName);
        newOrg.setSlang(orgSlang);
        newOrg = organizationRepository.save(newOrg);

        System.out.println(current_user);
        OrganizationUser organization = new OrganizationUser();
        organization.setOrganization(newOrg);
        organization.setUser(current_user);
        organization.setRole(ROLES.OWNER);

        organizationUserRepository.save(organization);

        System.out.println(current_user + " " + newOrg);
        return ResponseEntity.status(HttpStatus.CREATED).body(new OrganizationResponseDTO("true", ""));
    }

    public ResponseEntity<?> getOrganizationsService(@AuthenticationPrincipal UserDetails details) {
        User current_user = authService.getUser(details);

        System.out.println(current_user);
        if (current_user == null) {
            return  ResponseEntity.notFound().build();
        }

        List<OrgDashboardDTO> organizationUserList = organizationUserRepository.findByUser(current_user)
                .stream()
                .map(r -> new OrgDashboardDTO(
                        r.getOrganization().getId(),
                        r.getOrganization().getName(),
                        r.getOrganization().getSlang(),
                        r.getRole().name(),
                        r.getCreatedAt(),
                        r.getVisitedAt()
                ))
                .toList();

        if (organizationUserList.isEmpty()) {
            return  ResponseEntity.notFound().build();
        }

        System.out.println(organizationUserList);
        return ResponseEntity.ok(organizationUserList);
    }

    public ResponseEntity<?> getProjectsService(CurrentOrganizationDTO organizationDTO, @AuthenticationPrincipal UserDetails details) {
        User user = authService.getUser(details);

        if (user == null) return ResponseEntity.notFound().build();

        Optional<Organization> organization = organizationRepository.findById(organizationDTO.id());
        if (organization.isEmpty()) return  ResponseEntity.notFound().build();

        Organization org = organization.get();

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
