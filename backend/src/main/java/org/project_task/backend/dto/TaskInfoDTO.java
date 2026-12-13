package org.project_task.backend.dto;

import org.project_task.backend.entities.enums.STATUS;

import java.time.Instant;

public record TaskInfoDTO(
        Long id,
        String title,
        Long user_id,
        Long project_id,
        Instant created_at,
        Instant updated_at,
        STATUS status
) {
}
