import type {UserOrganizations} from "../../types/GlobalTypes.ts";
import {useEffect, useRef, useState} from "react";
import IconOfName from "../layout/IconOfName.tsx";
import {ChevronDown} from "lucide-react";

type Props = {
    organizationUser: UserOrganizations[];
    currentOrganizationUser: UserOrganizations;
    setCurrentOrganization: (org: UserOrganizations) => void;
};

export default function OrganizationList(
    {
        organizationUser,
        currentOrganizationUser,
        setCurrentOrganization,
    }: Props) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open) return;
        const onDown = (e: MouseEvent) => {
            if (!ref.current?.contains(e.target as Node)) setOpen(false);
        };
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false);
        };
        document.addEventListener("mousedown", onDown);
        document.addEventListener("keydown", onKey);
        return () => {
            document.removeEventListener("mousedown", onDown);
            document.removeEventListener("keydown", onKey);
        };
    }, [open]);

    const select = (org: UserOrganizations) => {
        setOpen(false);
        setCurrentOrganization(org);
    };

    return (
        <div ref={ref} className="relative w-64 max-w-full">
            <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-haspopup="menu"
                className="flex w-full cursor-pointer items-center justify-between gap-3 rounded border border-border p-2 px-3 text-left text-text"
            >
                <div className="flex min-w-0 items-center gap-3">
                    <div className="flex shrink-0 items-center justify-center">
                        <IconOfName name={currentOrganizationUser.name}/>
                    </div>
                    <p className="min-w-0 truncate font-body">{currentOrganizationUser.name}</p>
                    <p className="shrink-0 font-mono text-[11px] text-muted">{currentOrganizationUser.role}</p>
                </div>
                <ChevronDown className="shrink-0" size={16}/>
            </button>

            {open && (
                <div
                    role="menu"
                    className="absolute left-0 right-0 top-full z-50 mt-1.5 max-h-72 overflow-y-auto rounded border border-border bg-surface p-1.5"
                >
                    <p className="px-2 py-1 text-[12px] text-muted">Your organizations</p>

                    {organizationUser
                        .filter((org) => org.id_org !== currentOrganizationUser.id_org)
                        .map((org) => (
                            <OrganizationRow key={org.id_org} property={org} onSelect={select}/>
                        ))}
                </div>
            )}
        </div>
    );
}

export function OrganizationRow(
    {
        property,
        onSelect,
    }: {
        property: UserOrganizations;
        onSelect: (org: UserOrganizations) => void;
    }) {
    return (
        <button
            type="button"
            role="menuitem"
            onClick={() => onSelect(property)}
            className="flex w-full min-w-0 items-center gap-3 rounded p-2 text-left text-text hover:bg-surface-2 focus-visible:outline focus-visible:outline-accent"
        >
            <div className="flex shrink-0 items-center justify-center">
                <IconOfName name={property.name}/>
            </div>
            <span className="min-w-0">
                <p className="truncate font-body">{property.name}</p>
                <p className="font-mono text-[11px] text-muted">{property.role}</p>
            </span>
        </button>
    );
}