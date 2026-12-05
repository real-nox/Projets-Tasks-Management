import {Circle, CircleDot} from "lucide-react";
import {useState} from "react";
import CreateOrganizationComponent from "../components/organization/CreateOrganizationComponent.tsx";
import JoinOrganizationComponent from "../components/organization/JoinOrganizationComponent.tsx";

export default function SetupOrganization() {
    const [choice, setChoice] = useState<"create" | "join">("create")

    //Top bar to add for later
    return (
        <div className={"bg-bg flex h-screen w-screen items-center justify-center"}>
            <div className={"flex-row h-[60%] w-[38%] gap-5"}>
                <div className={"flex justify-between items-center gap-2 h-1/5"}>
                    <button
                        className={`cursor-pointer w-full rounded border-border border p-3 flex flex-row  align-middle justify-between ${choice === "create" ? 'bg-surface' : 'bg-bg'}`}
                        onClick={() => setChoice("create")}>
                        <div className={"flex-row text-start"}>
                            <h3 className={"text-text font-head"}>Créer une organisation</h3>
                            <p className={"text-muted font-body text-sm"}>Create org</p>
                        </div>
                        <div>
                            {choice === "create" ? <CircleDot/> : <Circle/>}
                        </div>
                    </button>
                    <button
                        className={`cursor-pointer w-full rounded border-border border p-3 flex flex-row  align-middle justify-between ${choice === "join" ? 'bg-surface' : 'bg-bg'}`}
                        onClick={() => setChoice("join")}>
                        <div className={"flex-row text-start"}>
                            <h3 className={"text-text font-head"}>Join an org</h3>
                            <p className={"text-muted font-body text-sm"}>Join org</p>
                        </div>
                        <div>
                            {choice === "join" ? <CircleDot/> : <Circle/>}
                        </div>
                    </button>
                </div>
                <div className={"border rounded border-border bg-surface flex"}>
                    {
                        choice === "create" ? <CreateOrganizationComponent/> : <JoinOrganizationComponent/>
                    }
                </div>
            </div>
        </div>
    )
}