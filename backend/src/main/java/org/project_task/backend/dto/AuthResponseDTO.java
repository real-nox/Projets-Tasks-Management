package org.project_task.backend.dto;

import org.project_task.backend.entities.Users;

public record AuthResponseDTO(boolean success, String accessToken, String refreshToken, Users users) {
}
