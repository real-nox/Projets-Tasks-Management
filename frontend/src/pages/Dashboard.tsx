import {useEffect} from "react";
import {getOrg} from "../api/organizationApi.ts";
import {useAuth} from "../hooks/UseAuth.tsx";

export default function Dashboard()  {
    const {logout} = useAuth()
    const getOrgs = async () => {
        await getOrg();
    }
    useEffect(() => {
        getOrgs()
    }, [])
    return (
        <div className={"bg-surface"}>
            <p className={"text-text"}>hi</p>
            <button className={"border border-border rounded bg-danger p-2 text-text"} onClick={() => logout()}>Logout</button>
        </div>
    )
}