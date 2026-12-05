import {useEffect, useState} from "react";
import {useAuth} from "../../hooks/UseAuth.tsx";
import type {Organizations} from "../../types/GlobalTypes.ts";
import {getOrg} from "../../api/organizationApi.ts";
import {useTheme} from "../../hooks/UseTheme.tsx";
import {Moon, Sun} from "lucide-react";

export default function TopBarComponent() {
    const {logout} = useAuth()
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
        <div className={"bg-surface h-[8vh] border border-b-muted items-center flex g-5 p-5"}>
            <div>
                <p className={"text-text font-head text-[1.9rem]"}>Projvia</p>
            </div>
            <div>
                <select name="" id="" className={"text-text"}>
                    {
                        organizations?.map((org) => (
                            <option>{org.name}</option>
                        ))
                    }
                </select>

            </div>
            <div>
                {
                    theme === "light" ? <Moon size={30} className={"text-text"} onClick={toggleTheme}/> : <Sun size={30} className={"text-text"} onClick={toggleTheme}/>
                }
            </div>
            <button onClick={logout}>Logout</button>
        </div>
    )
}