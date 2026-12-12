package org.project_task.backend.entities;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.Setter;

import java.io.Serializable;

;

@Getter
@Setter
@EqualsAndHashCode
@Embeddable
public class ProjectMemberId implements Serializable {
    private static final long serialVersionUID = 6225104137000870674L;
    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "project_id", nullable = false)
    private Long projectId;


}