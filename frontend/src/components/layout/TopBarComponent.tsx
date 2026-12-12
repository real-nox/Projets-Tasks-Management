import {useAuth} from "../../hooks/UseAuth.tsx";
import type {UserOrganizations} from "../../types/GlobalTypes.ts";
import {useTheme} from "../../hooks/UseTheme.tsx";
import {Moon, Sun} from "lucide-react";

export default function TopBarComponent({organizations, currentOrganizationUser, setCurrentOrganization}:
                                        {
                                            organizations: UserOrganizations[] | null,
                                            currentOrganizationUser: UserOrganizations | null,
                                            setCurrentOrganization: (org: UserOrganizations) => void
                                        }
) {
    const {logout, user} = useAuth()
    const {toggleTheme, theme} = useTheme()

    return (
        <div className={"bg-surface px-14 h-[8vh] border-b border-border items-center flex g-5 p-5"}>
            <div>
                <p className={"text-text font-head text-[1.9rem]"}>Projvia</p>
            </div>
            <div>
                <select
                    value={currentOrganizationUser?.id_org}
                    onChange={(e) => {
                        console.log(currentOrganizationUser)
                        const org: UserOrganizations | undefined = organizations?.find(o => o.id_org === Number(e.target.value))
                        console.log(org)
                        if (org) return setCurrentOrganization(org)
                    }}
                    name="" id="" className={"text-text"}>
                    {
                        organizations?.map((org: UserOrganizations) => (
                            <option key={org.id_org} value={org.id_org}>{org.name}</option>
                        ))
                    }
                </select>

            </div>
            <div>
                {
                    theme === "light" ? <Moon size={30} className={"text-text"} onClick={toggleTheme}/> :
                        <Sun size={30} className={"text-text"} onClick={toggleTheme}/>
                }
            </div>
            <div
                className={"font-bold text-bg rounded-full bg-info flex items-center justify-center font-mono w-10 h-10"}>
                {user?.username.substring(0, 2).toUpperCase()}
            </div>
            <button onClick={logout}>Logout</button>
        </div>
    )
}