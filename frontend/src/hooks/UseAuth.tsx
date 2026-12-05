import {createContext, useContext} from "react";
import type {status, UserAuth} from "../types/GlobalTypes.ts";

interface AuthContextType {
    status: status | null
    user: UserAuth | null
    accessKey: string | null
    register: (username: string, email: string, password: string) => Promise<{ success: boolean, error: string }>;
    login: (email: string, password: string) => Promise<{ success: boolean, error: string }>
    logout: () => Promise<void>
    fetchMe: () => Promise<void>
}

export const AuthContext = createContext<AuthContextType | null>(null)

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within AuthProvider');
    return ctx;
}