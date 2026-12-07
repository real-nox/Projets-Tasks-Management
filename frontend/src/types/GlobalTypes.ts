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
    id: number
    name: string
    slang: string
    role: Role
    active_at: Date
    created_at: Date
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