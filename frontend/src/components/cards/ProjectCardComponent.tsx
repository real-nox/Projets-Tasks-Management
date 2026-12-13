import type {Projects} from "../../types/GlobalTypes.ts";
import {useLocation, useNavigate} from "react-router-dom";

export default function ProjectCardComponent({p}: { p: Projects }) {
    const location = useLocation()
    const navigate = useNavigate()

    return (
        <button
            key={p.project_id}
            className="rounded border border-border bg-surface p-5 text-start"
            onClick={() => navigate(`${location.pathname}/${p.project_id}`, {replace: true})}
        >
            <p className="text-text font-head text-[15px]">{p.label}</p>
            <p className="text-muted font-body text-[11px]">{p.description}</p>
            <p className="text-muted font-body text-[13px]">{(new Date(p.due_to!)).toLocaleTimeString("en-EN", {
                month: "long",
                day: "numeric",
                hour: "numeric",
            }).toString()}</p>
        </button>
    )
}