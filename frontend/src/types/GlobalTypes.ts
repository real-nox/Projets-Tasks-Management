import React from "react";

export type Role = "owner" | "admin" | "manager" | "employee"

export interface Users {
    id: number
    username: string
    email: string
    password: string
    role: Role,
    id_org: number,
    created_at: Date
}

export interface UserAuth {
    id: number
    username: string
    email: string
    id_org: number,
    role: Role,
}

export interface Organizations {
    id: number
    name: string
    slang: string
    capital?: number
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