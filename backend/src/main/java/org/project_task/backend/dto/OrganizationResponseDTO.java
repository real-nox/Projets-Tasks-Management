package org.project_task.backend.dto;

import jakarta.annotation.Nonnull;
import jakarta.annotation.Nullable;

public record OrganizationResponseDTO(@Nonnull String success, @Nullable String error) {
}
