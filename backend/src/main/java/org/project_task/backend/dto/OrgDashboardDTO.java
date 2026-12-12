package org.project_task.backend.dto;

import java.time.Instant;

public record OrgDashboardDTO(
        Long user_id,
        Long org_id,
        String name,
        String slang,
        String role,
        Instant created_at,
        Instant active_at
) {
}