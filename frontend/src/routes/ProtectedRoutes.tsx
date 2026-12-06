import {Navigate, Outlet, useLocation} from "react-router-dom";
import {useAuth} from "../hooks/UseAuth.tsx";
import useGateTiming from "../utils/useGateTiming.ts";
import AuthLoader from "../components/loading/AuthLoaderComponent.tsx";
import {type Role} from "../types/GlobalTypes.ts";

export function ProtectedRoute({ roles, allowNoOrg = false, allowUnverified = false }: {roles?: Role, allowNoOrg?: boolean, allowUnverified? :boolean}) {
    const {user, status, fetchMe } = useAuth()
    const { showLoader, ready } = useGateTiming(status === "loading");
    const location = useLocation()

    if (!ready) return showLoader ? <AuthLoader onRetry={undefined} /> : null

    if (status === "error") return <AuthLoader onRetry={fetchMe} />

    if (status === "anonymous" || !user) return <Navigate to={"/login"} replace state={{from: location}} />

    if (!user.isActivated) {
        return allowUnverified ? <Outlet/> : <Navigate to="/verify" replace/>;
    }

    if (!allowNoOrg && !user?.id_org) return <Navigate to={"/new"} replace/>

    if (roles && user?.role && !roles.includes(user?.role)) {
        return <Navigate to={"/"} replace />
    }

    return <Outlet />
}