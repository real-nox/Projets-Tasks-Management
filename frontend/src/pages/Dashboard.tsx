import {useAuth} from "../hooks/UseAuth.tsx";

export default function Dashboard() {
    const {user, logout} = useAuth()
    return (
        <div className={"w-fit p-10"}>
            <p className={"text-text font-head text-5xl"}>HIIIIII {user?.username}</p>
            <button className={"text-surface border bg-danger rounded m-2 p-2 font-body"} onClick={logout}>Logout</button>
        </div>
    )
}