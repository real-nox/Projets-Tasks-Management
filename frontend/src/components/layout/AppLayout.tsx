import {Outlet} from "react-router-dom";
import LeftBarComponent from "./LeftBarComponent.tsx";
import TopBarComponent from "./TopBarComponent.tsx";
import {getOrg} from "../../api/organizationApi.ts";
import {useEffect, useState} from "react";
import type {UserOrganizations} from "../../types/GlobalTypes.ts";

export default function AppLayout() {
    const [organizations, setOrganizations] = useState<UserOrganizations[] | null>(null)
    const [currentOrganization, setCurrentOrganization] = useState<UserOrganizations | null>(null)

    useEffect(() => {
        getOrg()
            .then((r) => {
                setOrganizations(r)
                setCurrentOrganization(r ? r[0] : null)
            })
            .catch(e => console.error(e));
    }, [])

    //todo : check if org exists, if true then continue else return 404 page

    return (
        <div className={"bg-bg h-screen w-screen"}>
            <TopBarComponent organizations={organizations} currentOrganization={currentOrganization} setCurrentOrganization={setCurrentOrganization} />
            <div className={"h-[92vh] w-screen flex"}>
                <LeftBarComponent currentOrganization={currentOrganization!} />
                <Outlet />
            </div>
        </div>
    )
}