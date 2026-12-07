import {useOutletContext} from "react-router-dom";
import type {Project, UserOrganizations} from "../types/GlobalTypes.ts";
import {useEffect, useState} from "react";
import axios from "axios";
import AuthLoader from "../components/loading/AuthLoaderComponent.tsx";
import LineComponent from "../components/layout/LineComponent.tsx";

export default function Projects() {
    const {currentOrganization} = useOutletContext<{ currentOrganization: UserOrganizations }>()
    const [projects, setProjects] = useState<Project[] | null>(null)
    const [loading, setLoading] = useState<boolean>(false)

    //fetch Projects

    useEffect(() => {
        setLoading(true)
        axios.post("http://localhost:5000/api/organization/projects",
            currentOrganization
            , {withCredentials: true}).then((r) => {
            setProjects(r?.data || null);
        }).finally(() => setLoading(false));
    }, [currentOrganization]);

    if (loading) <AuthLoader stepMs={1000}/>

    return (
        <>
            <div>
                <p className={"text-muted text-[11px] font-mono"}>{currentOrganization.name.toUpperCase()} / 02 -
                    PROJECTS</p>
                <p className={"text-text text-[2.5rem] font-head"}>Projects</p>
            </div>
            <div>
                <LineComponent/>
                <table border={1} className={"table table-striped border-border"}>
                    <thead>
                    <tr>
                        <th className={"text-text"}>PROJECT</th>
                        <th className={"text-text"}>STATUS</th>
                        <th className={"text-text"}>DUE DATE</th>
                    </tr>
                    </thead>
                    <tbody>
                    {
                        projects?.map((item: Project) => (
                            <tr key={item.id}>
                                <td className={"text-text"}>{item.label}{item.description}</td>
                                <td className={"text-text"}>{item.updatedAt}</td>
                                <td className={"text-text"}>{item.dueTo}</td>
                            </tr>
                        ))
                    }
                    </tbody>
                </table>
            </div>
        </>
    )
}