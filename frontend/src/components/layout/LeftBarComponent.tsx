import type {listBarOptions, Role, UserOrganizations} from "../../types/GlobalTypes.ts";
import {NavLink, useParams} from "react-router-dom";
import {Bell, BriefcaseBusiness, Building, ClipboardCheck, HomeIcon, Settings, UserGroup} from "lucide-react";
import LineComponent from "./LineComponent.tsx";

export default function LeftBarComponent({currentOrganization}: { currentOrganization: UserOrganizations }) {
    const {slang} = useParams<{ slang: string }>();

    const role: Role = currentOrganization?.role.toLowerCase() as "owner" | "admin" | "manager" | "employee" ?? "employee"

    const RoleOption: listBarOptions[] = [
        {
            id: "overview",
            label: "Overview",
            icon: <HomeIcon/>,
            to: `/${slang}/dashboard`,
            roles: ["employee", "admin", "manager", "owner"]
        },
        {
            id: "projects",
            label: "Projects",
            icon: <BriefcaseBusiness/>,
            to: `/${slang}/projects`,
            roles: ["employee", "owner", "manager", "admin"]
        },
        {
            id: "tasks",
            label: "Tasks",
            to: `/${slang}/tasks`,
            icon: <ClipboardCheck/>,
            roles: ["employee", "owner", "manager", "admin"]
        },
        {
            id: "notifications",
            label: "Notifications",
            to: `/${slang}/notifications`,
            icon: <Bell/>,
            roles: ["employee", "admin", "manager", "owner"]
        },
        {id: "manager", label: "Team", to: `/${slang}/team`, icon: <UserGroup/>, roles: ["manager", "admin", "owner"]},
        {
            id: "owner",
            label: "Organization",
            icon: <Building/>,
            to: `/${slang}/organization/settings`,
            roles: ["owner"]
        },
    ]

    return (
        <aside
            className="group bg-surface w-18 hover:w-56 h-full border-r border-border p-3 flex flex-col gap-1.5 transition-[width] duration-200 overflow-hidden">
            {
                RoleOption.filter((item) =>
                    item.roles.includes(role)
                ).map((item) => (
                    <NavLink
                        key={item.id}
                        to={item.to}
                        className={({isActive}) =>
                            `w-full px-3 py-2 rounded font-body text-sm transition-colors flex items-center gap-3 overflow-hidden ${
                                isActive
                                    ? "bg-primary text-on-primary font-medium"
                                    : "text-text hover:bg-surface-2"
                            }`}>
                        <span className="shrink-0">{item.icon}</span>
                        <span
                            className="whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                            {item.label}
                        </span>
                    </NavLink>
                ))
            }
            <LineComponent/>
            <NavLink
                key={"settings"}
                to={`me/settings`}
                className={({isActive}) =>
                    `w-full px-3 py-2 rounded font-body text-sm transition-colors flex items-center gap-3 overflow-hidden ${
                        isActive
                            ? "bg-primary text-on-primary font-medium"
                            : "text-text hover:bg-surface-2"
                    }`}>
                <span className="shrink-0"><Settings/></span>
                <span
                    className="whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                            Settings
                        </span>
            </NavLink>


        </aside>
    )
}