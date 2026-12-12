package org.project_task.backend.entities;

import jakarta.persistence.*;
import lombok.Data;
import org.project_task.backend.entities.enums.ROLES;

@Entity
@Data
@Table(name = "project_members")
public class ProjectMember {
    @EmbeddedId
    private ProjectMemberId id;

    @MapsId("userId")
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @MapsId("projectId")
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "project_id", nullable = false)
    private Project project;

    @Enumerated(EnumType.STRING)
    @Column(name = "role", length = Integer.MAX_VALUE)
    private ROLES role;
}
