import TopBarUnverifiedComponent from "../layout/TopBarUnverifiedComponent.tsx";
import LineComponent from "../layout/LineComponent.tsx";
import {useLocation, useNavigate} from "react-router-dom";
import {useAuth} from "../../hooks/UseAuth.tsx";

export default function OrganizationCreated() {
    const {user} = useAuth()
    const location = useLocation<{ orgName: string, slug: string }>()
    const orgName = location.state?.orgName || "TESTER ORG"
    const orgSlug = location.state?.slug || "tester_org"
    const navigate = useNavigate()

    return (
        <div className={"bg-bg w-screen h-screen"}>
            <TopBarUnverifiedComponent/>
            <div className="h-[60vh] justify-center items-center flex">

                <div className="w-[40%] bg-surface border-border border rounded p-7">
                    <div className="flex gap-2 items-center">
                        <div className="bg-success border border-success rounded w-2 h-2"></div>
                        <span className="text-success font-mono text-[11px]">{" "} ORGANIZATION CREATED</span>
                    </div>
                    <p className="text-text text-[52px] font-head">{orgName} is ready</p>
                    <p className="text-muted pb-2">You’re the Owner of this new workspace. Projects and members will
                        appear here as your team gets started.</p>
                    <div className="py-2">
                        <LineComponent/>
                    </div>
                    <p className="text-text font-mono py-2">/{orgSlug}</p>
                    <p className="text-muted font-mono text-[11px] py-1">OWNER / {user?.username.toUpperCase()}</p>
                    <button
                        onClick={() => navigate("/", { replace : true })}
                        className="mt-4 text-text bg-bg border-border border rounded p-3">
                        Start your journey
                    </button>
                </div>
            </div>
        </div>
    )
}