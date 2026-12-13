package org.project_task.backend.dto;

import java.time.Instant;
import java.util.List;

public record ProjectInfoDTO(
        Long project_id,
        Long user_id,
        String label,
        String description,
        Instant due_to,
        Instant updated_at,
        Instant created_at,
        List<TaskInfoDTO> tasks
) {
}
