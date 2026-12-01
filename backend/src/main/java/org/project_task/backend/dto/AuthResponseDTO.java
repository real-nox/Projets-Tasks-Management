package org.project_task.backend.dto;

import jakarta.annotation.Nullable;
import org.antlr.v4.runtime.misc.NotNull;
import org.project_task.backend.entities.Users;

public record AuthResponseDTO(boolean success, @Nullable String accessToken, @Nullable String refreshToken, @NotNull Users users) {
}
