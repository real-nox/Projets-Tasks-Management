import {Navigate, Outlet, useLocation, useNavigate, useParams} from "react-router-dom";
import LeftBarComponent from "./LeftBarComponent.tsx";
import TopBarComponent from "./TopBarComponent.tsx";
import {getOrg} from "../../api/organizationApi.ts";
import {useCallback, useEffect, useState} from "react";
import type {UserOrganizations} from "../../types/GlobalTypes.ts";
import AuthLoader from "../loading/AuthLoaderComponent.tsx";

export default function AppLayout() {
    const {slang} = useParams()
    const {pathname} = useLocation()
    const navigate = useNavigate()

    const [organizations, setOrganizations] = useState<UserOrganizations[] | null>(null)
    const [loadingInfo, setLoadingInfo] = useState<boolean>(true)

    //Load List of organizations
    useEffect(() => {
        let active = false
        setLoadingInfo(true)

        getOrg()
            .then((r) => {
                if (!active) setOrganizations(r ?? [])
            })
            .catch(e => console.error(e))
            .finally(() => {
                if (!active) setLoadingInfo(false)
            })

        return () => {
            active = true
        }
    }, [])

    //Current org
    const currentOrganization = organizations?.find((org) => org.slang === slang)

    const selectOrganization = useCallback((org: UserOrganizations) => {
        const section = pathname.split("/").slice(2).join("/") || "dashboard"
        navigate(`/${org.slang}/${section}`)
    }, [pathname, navigate])

    if (loadingInfo) return <AuthLoader/>

    if (!currentOrganization) return <Navigate to={"/404"} replace/>
    //todo : check if org exists, if true then continue else return 404 page

    return (
        <div className={"bg-bg h-screen w-screen"}>
            <TopBarComponent
                organizations={organizations}
                currentOrganization={currentOrganization}
                setCurrentOrganization={selectOrganization}/>
            <div className={"h-[92vh] w-screen flex"}>
                <LeftBarComponent currentOrganization={currentOrganization}/>
                <div className={"w-full p-10 px-12"}>
                    <Outlet context={{currentOrganization}}/>
                </div>
            </div>
        </div>
    )
}