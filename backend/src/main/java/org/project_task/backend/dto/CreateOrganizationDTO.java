package org.project_task.backend.dto;

import jakarta.annotation.Nonnull;

public record CreateOrganizationDTO(
        @Nonnull String name, @Nonnull String slang
) {
}
