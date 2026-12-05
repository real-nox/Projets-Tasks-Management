import {useEffect} from "react";
import {getOrg} from "../api/organizationApi.ts";

export default function Dashboard()  {
    const getOrgs = async () => {
        await getOrg();
    }
    useEffect(() => {
        getOrgs()
    }, [])
    return (
        <p>hi</p>
    )
}