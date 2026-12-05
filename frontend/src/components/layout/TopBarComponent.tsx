import {useEffect, useState} from "react";
import {useAuth} from "../../hooks/UseAuth.tsx";
import type {Organizations} from "../../types/GlobalTypes.ts";
import {getOrg} from "../../api/organizationApi.ts";
import {useTheme} from "../../hooks/UseTheme.tsx";
import {Moon, Sun} from "lucide-react";

export default function TopBarComponent() {
    const {logout, user} = useAuth()
    const {toggleTheme, theme} = useTheme()
    const [organizations, setOrganizations] = useState<Organizations[] | null>(null)

    const getOrgs = async () => {
        const res: Organizations[] = await getOrg();
        return res;
    }

    useEffect(() => {
        getOrgs().then((r) => setOrganizations(r)).catch(e => console.error(e));
    }, [])

    return (
        <div className={"bg-surface h-[8vh] border-b border-border items-center flex g-5 p-5"}>
            <div>
                <p className={"text-text font-head text-[1.9rem]"}>Projvia</p>
            </div>
            <div>
                <select name="" id="" className={"text-text"}>
                    {
                        organizations?.map((org) => (
                            <option key={org.id}>{org.name}</option>
                        ))
                    }
                </select>

            </div>
            <div>
                {
                    theme === "light" ? <Moon size={30} className={"text-text"} onClick={toggleTheme}/> : <Sun size={30} className={"text-text"} onClick={toggleTheme}/>
                }
            </div>
            <div className={"font-bold text-bg rounded-full bg-info flex items-center justify-center font-mono w-10 h-10"}>
                {user?.username.substring(0,2).toUpperCase()}
            </div>
            <button onClick={logout}>Logout</button>
        </div>
    )
}