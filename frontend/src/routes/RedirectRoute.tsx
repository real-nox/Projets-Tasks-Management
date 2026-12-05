import {getOrg} from "../api/organizationApi.ts";
import {Navigate} from "react-router-dom";
import {useAuth} from "../hooks/UseAuth.tsx";
import {useEffect, useState} from "react";
import AuthLoader from "../components/loading/AuthLoaderComponent.tsx";

export default function RedirectRoute() {
    const { user, status } = useAuth()
    const [path, setPath] = useState<string>()

    useEffect(() => {
        if (status === "loading") return
        if (!user) {
            setPath("/login");
            return;
        }

        let isMounted = true;

        getOrg()
            .then((orgs) => {
                if (!isMounted) return;

                if (!orgs || orgs.length === 0) {
                    setPath("/new");
                } else {
                    setPath(`/${orgs[0].slang}/dashboard`);
                }
            })
            .catch((err) => {
                console.error("Failed to fetch organizations:", err);
                if (isMounted) setPath("/new");
            });

        return () => {
            isMounted = false;
        };
    }, [user, status]);


    if (!path) {
        return <AuthLoader />
    }
    console.log(path)
    return <Navigate to={path} replace />
}