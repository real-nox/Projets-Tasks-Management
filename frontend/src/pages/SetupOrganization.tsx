import {Circle, CircleDot} from "lucide-react";
import {useState} from "react";
import CreateOrganizationComponent from "../components/organization/CreateOrganizationComponent.tsx";
import JoinOrganizationComponent from "../components/organization/JoinOrganizationComponent.tsx";
import {useAuth} from "../hooks/UseAuth.tsx";
import {Navigate} from "react-router-dom";
import TopBarUnverifiedComponent from "../components/layout/TopBarUnverifiedComponent.tsx";

export default function SetupOrganization() {
    const {user} = useAuth()
    const [choice, setChoice] = useState<"create" | "join">("create")

    if (user?.id_org) return <Navigate to="/" replace/>

    return (
        <div className={"bg-bg h-screen w-screen"}>
            <TopBarUnverifiedComponent/>
            <div className="w-screen h-[92vh] flex justify-center">
                <div className={"flex-row h-[60%] w-[40%] pt-10 gap-5"}>
                    <div className={"flex justify-between items-center gap-2 h-1/5"}>
                        <button
                            className={`cursor-pointer w-full rounded border-border border p-5 flex flex-row  align-middle justify-between ${choice === "create" ? 'bg-surface' : 'bg-bg'}`}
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
                            className={`cursor-pointer w-full rounded border-border border p-5 flex flex-row  align-middle justify-between ${choice === "join" ? 'bg-surface' : 'bg-bg'}`}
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
        </div>
    )
}