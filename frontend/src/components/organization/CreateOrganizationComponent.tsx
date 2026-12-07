import LineComponent from "../layout/LineComponent.tsx";
import {useState} from "react";
import {createOrg} from "../../api/organizationApi.ts";
import * as React from "react";
import {useNavigate} from "react-router-dom";
import {useAuth} from "../../hooks/UseAuth.tsx";

export default function CreateOrganizationComponent() {
    const {fetchMe, logout} = useAuth()
    const [name, setName] = useState<string>("")
    const [slang, setSlang] = useState<string>("")
    const navigate = useNavigate()
    //const [errors, setErrors]

    const submitCreateOrg = async (ev: React.FormEvent<HTMLFormElement>) => {
        ev.preventDefault();
        try {
            await createOrg(name, slang);
            await fetchMe()
            navigate('/created', { replace: true, state: {orgName: name, slug: slang} });
        } catch (err) {
            console.error("Error:", err);
        }
    };

    return (
        <form method="post" className={"w-full"} onSubmit={(ev) => submitCreateOrg(ev)}>
            <div className={"flex flex-col h-full"}>
                <div className={"flex flex-col justify-around p-5 m-2"}>
                    <h1 className={"text-[2rem] text-text font-head"}>
                        Create a new organization
                    </h1>
                    <p className={"text-xs text-muted"}>
                        Group your projects, invite your team and keep work moving!
                    </p>
                </div>
                <LineComponent />
                <div className={"flex flex-row justify-start gap-1 p-2 m-2"}>
                    <div className={"w-1/3"}>
                        <label className={"text-text"} htmlFor="nom">Name</label>
                    </div>
                    <div className={"w-full"}>
                        <input type="text" id="nom" placeholder={"nom"} className={"bg-surface rounded border border-border p-2 font-body w-[95%] text-primary"} onInput={(e) => setName(e.currentTarget.value)} />
                        <p className={"pt-1 text-muted font-body"}>The name of your organization</p>
                    </div>
                </div>
                <LineComponent />
                <div className={"flex flex-row justify-start gap-1 p-2 m-2"}>
                    <div className={"w-1/3"}>
                        <label className={"text-text"} htmlFor="nom">Slug</label>
                    </div>
                    <div className={"w-full"}>
                        <input type="text" id="nom" placeholder={"nom"} className={"bg-surface rounded border border-border p-2 font-body w-[95%] text-primary"} onInput={(e) => setSlang(e.currentTarget.value)} />
                        <p className={"pt-1 text-muted font-body"}>The slug of your organization</p>
                    </div>
                </div>
                <LineComponent />
                <div className={"flex flex justify-around p-2 items-center"}>
                    <button
                        type={"button"}
                        onClick={logout}
                        className={"bg-danger text-on-primary font-body m-2 p-2 rounded border border-border w-1/2"}>
                        Logout
                    </button>
                    <button className={"bg-primary text-on-primary font-body m-2 p-2 rounded border border-border w-1/2"}>
                        Create organization
                    </button>
                </div>

            </div>
        </form>
    )
}