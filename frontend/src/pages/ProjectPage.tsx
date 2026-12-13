import {type DragEvent, type KeyboardEvent, useCallback, useEffect, useMemo, useState} from "react";
import {Navigate, useOutletContext, useParams} from "react-router-dom";
import axios from "axios";
import {useAuth} from "../hooks/UseAuth.tsx";
import {getProjectById} from "../api/projectApi.ts";
import type {columnsTasks, Project as ProjectData, Task, UserOrganizations} from "../types/GlobalTypes.ts";
import LineComponent from "../components/layout/LineComponent.tsx";
import {CardSkeleton, HeaderSkeleton} from "../components/loading/ContentLoadersComponents.tsx";
import {updateTaskStatus} from "../api/taskApi.ts";

type PageState = "loading" | "ready" | "notfound" | "error";

const COLUMNS: columnsTasks[] = [
    {label: "TO DO", value: "todo", color: "warning"},
    {label: "ONGOING", value: "ongoing", color: "info"},
    {label: "COMPLETED", value: "completed", color: "success"},
];

const code = (prefix: string, n: number) => `${prefix}-${String(n).padStart(3, "0")}`;

const formatDate = (iso?: string) =>
    iso
        ? new Date(iso).toLocaleString("en-GB", {day: "numeric", month: "long", hour: "numeric", minute: "2-digit"})
        : "";

export default function ProjectPage() {
    const {id} = useParams<{ id: string }>();
    const projectId = Number(id);
    const {user} = useAuth();
    const {currentOrganization} = useOutletContext<{ currentOrganization: UserOrganizations }>();

    const [project, setProject] = useState<ProjectData | null>(null);
    const [state, setState] = useState<PageState>("loading");
    const [attempt, setAttempt] = useState(0);

    const [draggingId, setDraggingId] = useState<number | null>(null);
    const [dragOverColumn, setDragOverColumn] = useState<string | null>(null);
    const [moveError, setMoveError] = useState<string | null>(null);

    useEffect(() => {
        if (!Number.isFinite(projectId)) {
            setState("notfound");
            return;
        }

        let ignore = false;
        setProject(null);
        setState("loading");

        getProjectById(projectId)
            .then((res) => {
                if (ignore) return;
                setProject(res.data);
                setState("ready");
            })
            .catch((err) => {
                if (ignore) return;
                setState(axios.isAxiosError(err) && err.response?.status === 404 ? "notfound" : "error");
            });

        return () => {
            ignore = true;
        };
    }, [projectId, attempt]);

    const canMoveAny = ["owner", "admin", "manager"].includes(currentOrganization.role.toLowerCase());
    const canMove = useCallback(
        (task: Task) => canMoveAny || task.user_id === user?.id,
        [canMoveAny, user?.id]
    );

    const tasksByColumn = useMemo(() => {
        const map: Record<string, Task[]> = {};
        COLUMNS.forEach((c) => (map[c.value] = []));
        project?.tasks?.forEach((t) => {
            (map[t.status.toLowerCase()] ??= []).push(t);
        });
        return map;
    }, [project]);

    const moveTask = useCallback(
        async (taskId: number, status: string) => {
            const task = project?.tasks?.find((t) => t.id === taskId);
            if (!task || task.status.toLowerCase() === status) return;

            const previous = task.status;
            const setStatus = (value: string) =>
                setProject((prev) =>
                    prev ? {
                        ...prev,
                        tasks: prev.tasks?.map((t) => (t.id === taskId ? {...t, status: value} : t))
                    } : prev
                );

            setMoveError(null);
            setStatus(status);
            try {
                await updateTaskStatus(taskId, status.toUpperCase());
            } catch {
                setStatus(previous);
                setMoveError("Could not move the task. It was put back where it was.");
            }
        },
        [project]
    );

    const handleDragStart = (e: DragEvent<HTMLElement>, task: Task) => {
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", String(task.id));

        const card = e.currentTarget;
        const clone = card.cloneNode(true) as HTMLElement;
        clone.style.position = "fixed";
        clone.style.top = "-1000px";
        clone.style.left = "-1000px";
        clone.style.width = `${card.offsetWidth}px`;
        clone.style.transform = "rotate(3deg)";
        document.body.appendChild(clone);
        e.dataTransfer.setDragImage(clone, 24, 24);
        setTimeout(() => clone.remove(), 0);

        setTimeout(() => setDraggingId(task.id), 0);
    };

    const handleDragEnd = () => {
        setDraggingId(null);
        setDragOverColumn(null);
    };

    const handleDragOver = (e: DragEvent<HTMLElement>, column: string) => {
        if (draggingId === null) return;
        e.preventDefault();
        e.dataTransfer.dropEffect = "move";
        setDragOverColumn(column);
    };

    const handleDragLeave = (e: DragEvent<HTMLElement>) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDragOverColumn(null);
    };

    const handleDrop = (e: DragEvent<HTMLElement>, column: string) => {
        e.preventDefault();
        const taskId = Number(e.dataTransfer.getData("text/plain"));
        setDragOverColumn(null);
        setDraggingId(null);
        if (Number.isFinite(taskId)) moveTask(taskId, column);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLElement>, task: Task) => {
        if (!e.altKey || !canMove(task)) return;
        const index = COLUMNS.findIndex((c) => c.value === task.status.toLowerCase());
        const next = e.key === "ArrowRight" ? index + 1 : e.key === "ArrowLeft" ? index - 1 : -1;
        if (next < 0 || next >= COLUMNS.length) return;
        e.preventDefault();
        moveTask(task.id, COLUMNS[next].value);
    };

    if (state === "notfound") return <Navigate to="/404" replace/>;

    if (state === "error") {
        return (
            <div role="alert" className="grid w-fit gap-3">
                <p className="text-text">Could not load this project.</p>
                <button
                    type="button"
                    onClick={() => setAttempt((a) => a + 1)}
                    className="w-fit rounded border border-primary bg-primary px-4 py-2 font-medium text-on-primary"
                >
                    Try again
                </button>
            </div>
        );
    }

    const loading = state === "loading" || !project;
    const total = project?.tasks?.length ?? 0;
    const completed = tasksByColumn.completed?.length ?? 0;

    return (
        <>
            {loading ? (
                <HeaderSkeleton/>
            ) : (
                <div className="grid gap-2 pb-2">
                    <p className="font-mono text-[11px] text-text">PROJECTS / {code("PR", project.project_id)}</p>
                    <h1 className="font-head text-[2.5rem] text-text">{project.label}</h1>
                    <p className="font-mono text-[11px] text-text">{project.description}</p>
                    <p className="font-mono text-[11px] text-text">
                        Tasks {completed}/{total}
                    </p>
                </div>
            )}
            <LineComponent/>

            <p role="status" className="min-h-5 pt-2 text-[13px] text-danger">
                {moveError}
            </p>

            <div className="grid grid-cols-3 gap-10 pt-3" aria-busy={loading}>
                {COLUMNS.map((col) => {
                    const tasks = tasksByColumn[col.value] ?? [];
                    const isOver = dragOverColumn === col.value;

                    return (
                        <section
                            key={col.value}
                            aria-label={col.label}
                            className="flex flex-col"
                            onDragOver={(e) => handleDragOver(e, col.value)}
                            onDragLeave={handleDragLeave}
                            onDrop={(e) => handleDrop(e, col.value)}
                        >
                            <div className="flex items-center justify-between gap-2 py-2">
                                <div className="flex items-center gap-2">
                                    <span
                                        className="h-4 w-4 rounded-full"
                                        style={{backgroundColor: `var(--${col.color})`}}
                                        aria-hidden="true"
                                    />
                                    <h2 className="text-text">{col.label}</h2>
                                </div>
                                <p className="font-mono text-text">{loading ? "-" : tasks.length}</p>
                            </div>
                            <LineComponent/>

                            <div
                                className={`mt-2 grid min-h-37.5 auto-rows-auto gap-2 rounded border border-dashed p-2 transition-colors ${
                                    isOver ? "border-accent bg-surface-2" : "border-transparent"
                                }`}
                            >
                                {loading ? (
                                    <>
                                        <CardSkeleton/>
                                        <CardSkeleton/>
                                    </>
                                ) : (
                                    tasks.map((t) => {
                                        const movable = canMove(t);
                                        return (
                                            <article
                                                key={t.id}
                                                tabIndex={0}
                                                draggable={movable}
                                                onDragStart={(e) => handleDragStart(e, t)}
                                                onDragEnd={handleDragEnd}
                                                onKeyDown={(e) => handleKeyDown(e, t)}
                                                aria-label={`${code("TK", t.id)} ${t.title}`}
                                                title={movable ? "Drag to move. Alt + arrows with the keyboard." : "Only the assignee or a manager can move this card."}
                                                className={`w-full rounded border border-border bg-surface p-5 text-start focus-visible:outline-2 focus-visible:outline-accent ${
                                                    movable ? "active:cursor-grabbing" : "cursor-default"
                                                } ${draggingId === t.id ? "opacity-40" : ""}`}
                                            >
                                                <p className="font-head text-[15px] text-text">{code("TK", t.id)}</p>
                                                <p className="font-body text-[11px] text-muted">{t.title}</p>
                                                <p className="font-body text-[13px] text-muted">{formatDate(t.created_at)}</p>
                                            </article>
                                        );
                                    })
                                )}

                                {isOver && (
                                    <p className="flex h-24 items-center justify-center font-mono text-sm text-muted">
                                        Drop here to move
                                    </p>
                                )}
                            </div>
                        </section>
                    );
                })}
            </div>
        </>
    );
}