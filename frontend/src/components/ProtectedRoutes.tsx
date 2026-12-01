import {Navigate, Outlet} from "react-router-dom";

export default function ProtectedRoutes({ isAuthenticated } : { isAuthenticated : boolean }) {
    if (!isAuthenticated)
        return <Navigate to={"/login"} replace/>

    return <Outlet />
}