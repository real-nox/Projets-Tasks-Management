import LineComponent from "../layout/LineComponent.tsx";

export default function JoinOrganizationComponent() {
    return (
        <form method="post" className={"w-full"}>
            <div className={"flex flex-col h-full"}>
                <div className={"flex flex-col justify-around p-5 m-2"}>
                    <h1 className={"text-[2rem] text-text font-head"}>
                        Join an organization
                    </h1>
                    <p className={"text-xs text-muted"}>
                        Group your projects, invite your team and keep work moving!
                    </p>
                </div>
                <LineComponent />
                <div className={"flex flex-row justify-start gap-1 p-2 m-2"}>
                    <div className={"w-1/3"}>
                        <label className={"text-text"} htmlFor="">Slang</label>
                    </div>
                    <div className={"w-full"}>
                        <input type="text" placeholder={"slang"} className={"bg-surface rounded border border-border p-2 font-body w-[95%]"}/>
                        <p>The slang of your org</p>
                    </div>
                </div>
                <LineComponent />
                <div className={"flex flex-col justify-around p-2 items-center"}>
                    <button className={"bg-primary text-on-primary font-body m-2 p-2 rounded border border-border w-1/2"}>Join organization</button>
                </div>
            </div>
        </form>
    )
}