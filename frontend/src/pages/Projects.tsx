import {Navigate, useOutletContext} from "react-router-dom";
import type {Projects, UserOrganizations} from "../types/GlobalTypes.ts";
import {useEffect, useState} from "react";
import LineComponent from "../components/layout/LineComponent.tsx";
import ProjectCardComponent from "../components/cards/ProjectCardComponent.tsx";
import {PageLoader} from "../components/loading/ContentLoadersComponents.tsx";
import {useAuth} from "../hooks/UseAuth.tsx";
import {Plus} from "lucide-react";
import {getOrgProjectsByUser} from "../api/projectApi.ts";

export default function Projects() {
    const {user} = useAuth();
    const {currentOrganization} = useOutletContext<{ currentOrganization: UserOrganizations }>()
    const [projects, setProjects] = useState<Projects[] | null>(null)
    const [loading, setLoading] = useState<boolean>(true)

    //fetch Projects
    useEffect(() => {
        let active = false

        if (!active) {
            getOrgProjectsByUser(currentOrganization)
                .then((res) => setProjects(res?.data || null))
                .finally(() => setLoading(false));
        }

        return () => {
            active = true;
        }
    }, [currentOrganization]);

    if (!user) return <Navigate to={"/"} replace/>

    return (
        <>
            <div className="flex justify-between items-center">
                <div>
                    <p className={"text-muted text-[11px] font-mono"}>{currentOrganization.name.toUpperCase()} / 02 -
                        PROJECTS</p>
                    <p className={"text-text text-[2.5rem] font-head"}>Projects</p>
                </div>
                <div>
                    {
                        (currentOrganization.role.toLowerCase() === "owner" || currentOrganization.role === "admin") &&
                        <button
                            className="rounded border border-border text-on-primary flex items-center p-2 bg-primary">
                            <Plus/>New project
                        </button>
                    }
                </div>
            </div>
            <div>
                <LineComponent/>
                <div
                    className={"grid grid-cols-[repeat(auto-fit,minmax(max(30%,250px),1fr))] gap-5 mt-2 w-full"}>
                    {
                        loading ?
                            <PageLoader/> :
                            projects?.map((project) => <ProjectCardComponent key={project.project_id} p={project}/>)
                    }
                </div>

                {/*<table border={1} className={"table table-striped border-border"}>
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
                            <tr
                                draggable
                                onDragStart={(e)=> e.dataTransfer.setData("id", item.id.toString())}
                                key={item.id}>
                                <td className={"text-text"}>{item.label}{item.description}</td>
                                <td className={"text-text"}>{item.updatedAt}</td>
                                <td className={"text-text"}>{item.dueTo}</td>
                            </tr>
                        ))
                    }
                    </tbody>
                </table>
           */} </div>
        </>
    )
}