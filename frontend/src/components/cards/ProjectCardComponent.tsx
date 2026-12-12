import type {Project} from "../../types/GlobalTypes.ts";
import {useLocation} from "react-router-dom";

export default function ProjectCardComponent({p} : {p : Project}) {
    const location = useLocation()
    return (
        <a key={p.id} className="rounded border border-border bg-surface p-5" href={`${location.pathname}/${p.id.toString()}`}>
            <p className="text-text font-head text-[15px]">{p.label}</p>
            <p className="text-muted font-body text-[11px]">{p.description}</p>
            <p className="text-muted font-body text-[13px]">{(new Date(p.dueTo!)).toLocaleTimeString("en-EN", {
                month: "long",
                day: "numeric",
                hour: "numeric",
            }).toString()}</p>
        </a>
    )
}