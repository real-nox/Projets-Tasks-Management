import {useAuth} from "../hooks/UseAuth.tsx";
import {Navigate, Outlet} from "react-router-dom";

export default function PublicRoutes() {
    const {user, loading } = useAuth()

    if (loading) return null
    if (user) return <Navigate to={user?.id_org ? '/dashboard' : '/new'} replace />
    return <Outlet />
}