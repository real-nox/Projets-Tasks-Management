package org.project_task.backend.dto;

import jakarta.annotation.Nullable;

public record AuthResponseDTO(boolean success, @Nullable String accessToken, @Nullable String refreshToken) {
}
