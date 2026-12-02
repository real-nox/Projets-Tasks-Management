import {Navigate, Outlet} from "react-router-dom";
import {useAuth} from "../hooks/UseAuth.tsx";

export function ProtectedRoutes() {
    const {user} = useAuth()

    if (!user)
        return <Navigate to={"/login"} replace/>

    return <Outlet />
}

export function RequireOrg() {
    const {user} = useAuth()
    if (!user?.id_org) return <Navigate to={"/new"} replace/>
    return <Outlet />
}

export function RequireNoOrg() {
    const { user } = useAuth()
    if (user?.id_org) return <Navigate to="/dashboard" replace />
    return <Outlet />
}