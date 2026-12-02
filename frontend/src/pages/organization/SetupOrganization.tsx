import {Circle, CircleDot} from "lucide-react";
import {useState} from "react";

export default function SetupOrganization() {
    const [choice, setChoice] = useState<"create" | "join">("create")

    //Top bar to add for later
    return (
        <div className={"flex h-screen w-screen items-center justify-center"}>
            <div className={"flex-row h-1/2 w-1/2"}>
                <div className={"flex justify-between items-center gap-2"}>
                    <button
                        className={`cursor-pointer w-100 border rounded-lg border-gray-200 p-3 flex flex-row  align-middle justify-between ${choice === "create" ? 'bg-[#4F46E5]' : 'bg-gray-700' }`}
                        onClick={() => setChoice("create")}>
                        <div className={"flex-row text-start"}>
                            <h3 className={"text-white"}>Créer une organisation</h3>
                            <p className={"text-gray-300 text-sm"}>Create org</p>
                        </div>
                        <div>
                            {choice === "create" ? <CircleDot/> : <Circle />}
                        </div>
                    </button>
                    <button
                        className={`cursor-pointer w-100 border rounded-lg border-gray-200 p-3 flex flex-row  align-middle justify-between ${choice === "join" ? 'bg-[#4F46E5]' : 'bg-gray-700' }`}
                        onClick={() => setChoice("join")}>
                        <div className={"flex-row text-start"}>
                            <h3 className={"text-white"}>Join an org</h3>
                            <p className={"text-gray-300 text-sm"}>Join org</p>
                        </div>
                        <div>
                            {choice === "join" ? <CircleDot/> : <Circle />}
                        </div>
                    </button>
                </div>
                <div className={"border rounded-lg border-gray-200 bg-gray-700 p-5 h-full flex"}>
                    <div>
                        <p className={"text-white"}>HEY</p>
                    </div>
                </div>

            </div>
        </div>
    )
}