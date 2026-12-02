import { CircleDot} from "lucide-react";

export default function SetupOrganization() {
        //Top bar to add for later
    return (
        <div className={"flex h-screen w-screen items-center justify-center"}>
            <div className={"flex-row h-1/2 w-1/2"}>
                <div className={"flex justify-between items-center gap-2"}>
                    <button className={"cursor-pointer bg-gray-700 w-100 border rounded-lg border-gray-200 p-3 flex flex-row  align-middle justify-between"}>
                        <div className={"flex-row text-start"}>
                            <h3 className={"text-white"}>Créer une organisation</h3>
                            <p className={"text-gray-300 text-sm"}>Create org</p>
                        </div>
                        <div>
                            <CircleDot />
                        </div>
                    </button>
                    <button className={"cursor-pointer bg-gray-700 w-100 border rounded-lg border-gray-200 p-3 flex flex-row  align-middle justify-between"}>
                        <div className={"flex-row text-start"}>
                            <h3 className={"text-white"}>Join an org</h3>
                            <p className={"text-gray-300 text-sm"}>Join org</p>
                        </div>
                        <div>
                            <CircleDot />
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