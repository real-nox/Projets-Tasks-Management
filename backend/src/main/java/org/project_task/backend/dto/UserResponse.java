package org.project_task.backend.dto;

import jakarta.annotation.Nullable;
import org.project_task.backend.entities.enums.ROLES;

public record UserResponse(Long id, String username, String email, Long id_org, @Nullable ROLES role, Boolean isActivated ) {
}
