import {useOutletContext} from "react-router-dom";
import type {Project, UserOrganizations} from "../types/GlobalTypes.ts";
import {useEffect, useState} from "react";
import axios from "axios";
import LineComponent from "../components/layout/LineComponent.tsx";
import ProjectCardComponent from "../components/cards/ProjectCardComponent.tsx";
import {PageLoader} from "../components/loading/ContentLoadersComponents.tsx";

export default function Projects() {
    const {currentOrganization} = useOutletContext<{ currentOrganization: UserOrganizations }>()
    const [projects, setProjects] = useState<Project[] | null>(null)
    const [loading, setLoading] = useState<boolean>(true)

    //fetch Projects

    useEffect(() => {
        axios.post("http://localhost:5000/api/organization/projects",
            currentOrganization
            , {withCredentials: true}).then((r) => {
            setProjects(r?.data || null);
        }).finally(() => setLoading(false));
    }, [currentOrganization]);

    return (
        <>
            <div>
                <p className={"text-muted text-[11px] font-mono"}>{currentOrganization.name.toUpperCase()} / 02 -
                    PROJECTS</p>
                <p className={"text-text text-[2.5rem] font-head"}>Projects</p>
            </div>
            <div>
                <LineComponent/>
                <div
                    className={"grid grid-cols-[repeat(auto-fit,minmax(max(30%,250px),1fr))] gap-5 mt-2 w-full"}>
                    {
                        loading ?
                            <PageLoader /> :
                            projects?.map((project) => <ProjectCardComponent p={project}/>)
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