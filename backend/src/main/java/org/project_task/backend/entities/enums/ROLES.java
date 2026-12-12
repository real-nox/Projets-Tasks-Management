package org.project_task.backend.entities.enums;

public enum ROLES {
    OWNER,
    ADMIN,
    MANAGER,
    EMPLOYEE;

    public boolean highAuthority() {
        return this == OWNER || this == ADMIN;
    }
}
