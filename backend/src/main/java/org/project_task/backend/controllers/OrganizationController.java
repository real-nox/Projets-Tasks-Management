package org.project_task.backend.controllers;

import org.project_task.backend.dto.CreateOrganizationDTO;
import org.project_task.backend.dto.OrganizationResponseDTO;
import org.project_task.backend.entities.Organization;
import org.project_task.backend.entities.User;
import org.project_task.backend.repositories.OrganizationRepository;
import org.project_task.backend.repositories.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import static org.springframework.http.ResponseEntity.status;

@RestController
@RequestMapping("/api/organization")
public class OrganizationController {
    private final OrganizationRepository organizationRepository;
    private final UserRepository userRepository;
    public OrganizationController(OrganizationRepository organizationRepository, UserRepository userRepository) {
        this.organizationRepository =  organizationRepository;
        this.userRepository = userRepository;
    }

    @PostMapping("/create")
    public ResponseEntity<OrganizationResponseDTO> createOrganization(@RequestBody CreateOrganizationDTO requestBody, @AuthenticationPrincipal UserDetails details) {
        long userId = Long.parseLong(details.getUsername());
        User current_user = userRepository.findUsersById(userId).orElse(null);

        if (current_user == null) {
            return  ResponseEntity.badRequest().build();
        }

        String orgName = requestBody.name();
        String orgSlang = requestBody.slang();

        Organization newOrg = new Organization();
        newOrg.setName(orgName);
        newOrg.setSlang(orgSlang);

        long orgId = organizationRepository.save(newOrg).getId();
        current_user.setIdOrg(orgId);
        current_user.setRole("OWNER");

        userRepository.save(current_user);

        System.out.println(current_user + " " + newOrg);
        return ResponseEntity.status(HttpStatus.CREATED).body(new OrganizationResponseDTO("true", ""));
    }
}
