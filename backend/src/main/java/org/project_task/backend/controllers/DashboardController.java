package org.project_task.backend.controllers;

import org.project_task.backend.dto.OrgDashboardDTO;
import org.project_task.backend.entities.Organization;
import org.project_task.backend.entities.OrganizationUser;
import org.project_task.backend.entities.User;
import org.project_task.backend.repositories.OrganizationUserRepository;
import org.project_task.backend.repositories.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final UserRepository userRepository;
    private final OrganizationUserRepository organizationUserRepository;

    public DashboardController(UserRepository userRepository, OrganizationUserRepository organizationUserRepository) {
        this.userRepository = userRepository;
        this.organizationUserRepository = organizationUserRepository;
    }

    @GetMapping("/")
    public ResponseEntity<?> dashboard(@AuthenticationPrincipal UserDetails details) {
        long user_id = Long.parseLong(details.getUsername());
        User user = userRepository.findUsersById(user_id).orElse(null);

        if (user == null) {
            return  ResponseEntity.notFound().build();
        }

        List<OrgDashboardDTO> organizationUserList = organizationUserRepository.findByUser(user)
                .stream()
                .map(r -> new OrgDashboardDTO(
                        r.getOrganization().getId(),
                        r.getOrganization().getName(),
                        r.getOrganization().getSlang(),
                        r.getRole().name(),
                        r.getCreatedAt()
                ))
                .toList();

        if (organizationUserList.isEmpty()) {
            return  ResponseEntity.notFound().build();
        }

        System.out.println(organizationUserList);
        return ResponseEntity.ok(organizationUserList);
    }
}
