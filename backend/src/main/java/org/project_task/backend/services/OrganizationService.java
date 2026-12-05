package org.project_task.backend.services;

import org.project_task.backend.dto.OrganizationResponseDTO;
import org.project_task.backend.entities.Organization;
import org.project_task.backend.entities.OrganizationUser;
import org.project_task.backend.entities.User;
import org.project_task.backend.entities.enums.ROLES;
import org.project_task.backend.repositories.OrganizationRepository;
import org.project_task.backend.repositories.OrganizationUserRepository;
import org.project_task.backend.repositories.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

@Service
public class OrganizationService {
    private final UserRepository userRepository;
    private final OrganizationRepository organizationRepository;
    private final OrganizationUserRepository organizationUserRepository;

    public OrganizationService(UserRepository userRepository, OrganizationRepository organizationRepository, OrganizationUserRepository organizationUserRepository) {
        this.userRepository = userRepository;
        this.organizationRepository = organizationRepository;
        this.organizationUserRepository = organizationUserRepository;
    }


    public ResponseEntity<OrganizationResponseDTO> createOrganizationService(String orgName, String orgSlang, @AuthenticationPrincipal UserDetails details) {
        long userId = Long.parseLong(details.getUsername());
        User current_user = userRepository.findUsersById(userId).orElse(null);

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

}
