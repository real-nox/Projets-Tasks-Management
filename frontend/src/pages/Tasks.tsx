import {useOutletContext} from "react-router-dom";
import type {UserOrganizations} from "../types/GlobalTypes.ts";
import LineComponent from "../components/layout/LineComponent.tsx";

export function Tasks() {
    const {currentOrganization} = useOutletContext<{currentOrganization: UserOrganizations}>()

    return <>
        <div className="flex justify-between items-center">
            <div>
                <p className={"text-muted text-[11px] font-mono"}>{currentOrganization.name.toUpperCase()} / 02 -
                    Tasks</p>
                <p className={"text-text text-[2.5rem] font-head"}>Tasks</p>
            </div>
        </div>
        <LineComponent />
    </>
}