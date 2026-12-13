package org.project_task.backend.dto;

import java.time.Instant;

public record ProjectsDTO(
        Long org_id,
        Long project_id,
        String label,
        String description,
        Instant due_to,
        Instant updated_at,
        Instant created_at
) {
}
