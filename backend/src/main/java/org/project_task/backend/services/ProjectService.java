package org.project_task.backend.services;

import org.project_task.backend.dto.CurrentOrganizationDTO;
import org.project_task.backend.dto.ProjectInfoDTO;
import org.project_task.backend.dto.ProjectsDTO;
import org.project_task.backend.dto.TaskInfoDTO;
import org.project_task.backend.entities.*;
import org.project_task.backend.repositories.OrganizationUserRepository;
import org.project_task.backend.repositories.ProjectMemberRepository;
import org.project_task.backend.repositories.ProjectRepository;
import org.springframework.data.crossstore.ChangeSetPersister;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class ProjectService {
    private final AuthService authService;
    private final ProjectRepository projectRepository;
    private final OrganizationUserRepository organizationUserRepository;
    private final ProjectMemberRepository projectMemberRepository;
    private final TaskService taskService;

    public ProjectService(AuthService authService, ProjectRepository projectRepository, OrganizationUserRepository organizationUserRepository, ProjectMemberRepository projectMemberRepository, TaskService taskService) {
        this.authService = authService;
        this.projectRepository = projectRepository;
        this.organizationUserRepository = organizationUserRepository;
        this.projectMemberRepository = projectMemberRepository;
        this.taskService = taskService;
    }

    public ResponseEntity<List<ProjectsDTO>> getProjectsService(CurrentOrganizationDTO organizationDTO, @AuthenticationPrincipal UserDetails details) {
        User user = authService.getUser(details);

        //Existence in organization
        OrganizationUser orgMember = organizationUserRepository
                .findByUserIdAndOrganizationId(organizationDTO.id_user(), organizationDTO.id_org())
                .orElse(null);

        if (orgMember == null) return ResponseEntity.notFound().build();

        //Projects
        List<Project> projects = orgMember.getRole().highAuthority()
                ? projectRepository.findAllByOrganizationId(organizationDTO.id_org())
                : projectRepository.findVisibleToMember(user.getId(), organizationDTO.id_org());

        List<ProjectsDTO> projectsDTOS = new ArrayList<>();

        for (Project project : projects) {
            projectsDTOS.add(new ProjectsDTO(
                    project.getOrganization().getId(),
                    project.getId(),
                    project.getLabel(),
                    project.getDescription(),
                    project.getDueTo(),
                    project.getUpdatedAt(),
                    project.getCreatedAt())
            );
        }

        return ResponseEntity.ok(projectsDTOS);
    }

    public ResponseEntity<?> getProjectService(Long id, UserDetails details) throws ChangeSetPersister.NotFoundException {
        User user = authService.getUser(details);

        //Existence of project
        Project project = projectRepository.findById(id).orElseThrow(ChangeSetPersister.NotFoundException::new);

        //Existence in organization
        OrganizationUser orgMember = organizationUserRepository
                .findByUserIdAndOrganizationId(user.getId(), project.getOrganization().getId())
                .orElseThrow(ChangeSetPersister.NotFoundException::new);

        //Allowed
        boolean allowed = orgMember.getRole().highAuthority() || projectMemberRepository.existsById(new ProjectMemberId(project.getId(), user.getId()));

        if (!allowed) throw new ChangeSetPersister.NotFoundException();

        //Tasks
        List<Task> projectTasks = taskService.getProjectTasks(project.getId());

        List<TaskInfoDTO> tasks = new ArrayList<>();

        for (Task task : projectTasks) {
            tasks.add(new TaskInfoDTO
                    (task.getId(),
                            task.getTitle(),
                            task.getUser().getId(),
                            task.getProject().getId(),
                            task.getCreatedAt(),
                            task.getUpdatedAt(),
                            task.getStatus()));
        }

        ProjectInfoDTO infoDTO = new ProjectInfoDTO(
                id,
                user.getId(),
                project.getLabel(),
                project.getDescription(),
                project.getDueTo(),
                project.getUpdatedAt(),
                project.getCreatedAt(),
                tasks
        );
        return ResponseEntity.ok(infoDTO);
    }
}
