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