package org.project_task.backend.dto;

import java.time.Instant;

public record OrgDashboardDTO(
        Long id_user,
        Long id_org,
        String name,
        String slang,
        String role,
        Instant created_at,
        Instant active_at
) {
}