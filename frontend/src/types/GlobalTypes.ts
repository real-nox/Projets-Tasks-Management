import React from "react";

export type Role = "owner" | "admin" | "manager" | "employee"

export interface UserAuth {
    id: number
    username: string
    email: string
    id_org: number,
    role: Role,
    isActivated: boolean
}

export interface Organizations {
    id: number
    name: string
    slang: string
    capital?: number
    created_at: Date
}

export interface UserOrganizations {
    id_user: number
    id_org: number
    name: string
    slang: string
    role: Role
    active_at: Date
    created_at: Date
}

export interface Projects {
    project_id: number
    org_id: number
    label: string
    description: string | null
    due_to: string
    created_at: string
    updated_at: string | null
}

export interface Project {
    project_id: number
    label: string
    description: string | null
    due_to: string
    created_at: string
    updated_at: string | null
    tasks: Task[] | null
}

export interface Task {
    id: number
    title: string
    user_id: number
    project_id: number
    status: taskStatus
    updated_at: string
    created_at: string
}

export type taskStatus = "todo" | "ongoing" | "completed"

export interface columnsTasks {
    label: string
    value: taskStatus,
    color: string
}

export type status = "loading" | "error" | "anonymous" | "authenticated"

export interface listBarOptions {
    id: string,
    label: string;
    icon: React.ReactNode
    to: string,
    roles: Role[]
}

export type Themes = "light" | "dark"

export interface ThemeContextType {
    theme: Themes;
    setTheme: React.Dispatch<React.SetStateAction<Themes>>;
    toggleTheme: () => void;
}