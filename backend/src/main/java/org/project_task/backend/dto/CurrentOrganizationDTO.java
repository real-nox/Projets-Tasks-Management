package org.project_task.backend.dto;

import java.time.Instant;

public record CurrentOrganizationDTO(
        Long id_user,
        Long id_org,
        String name,
        String role,
        Instant active_at,
        String slang,
        Instant created_at
) {
}
