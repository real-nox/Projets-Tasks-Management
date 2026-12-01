package org.project_task.backend.dto;

import jakarta.annotation.Nullable;

public record UserResponse(Long id, String username, String email, Long id_org, @Nullable String role ) {
}
