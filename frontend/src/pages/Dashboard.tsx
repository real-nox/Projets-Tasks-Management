import TopBarComponent from "../components/layout/TopBarComponent.tsx";
import LeftBarComponent from "../components/layout/LeftBarComponent.tsx";
import {useAuth} from "../hooks/UseAuth.tsx";

export default function Dashboard() {
    const {user} = useAuth()
    return (
        <div className={"w-fit p-10"}>
            <p className={"text-text font-head text-5xl"}>HIIIIII {user?.username}</p>
        </div>
    )
}