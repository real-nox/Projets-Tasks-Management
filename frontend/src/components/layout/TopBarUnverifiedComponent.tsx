import {useAuth} from "../../hooks/UseAuth.tsx";

export default function TopBarUnverifiedComponent() {
    const { user } = useAuth()

    const first = user?.username?.split(' ')[0] ?? ""
    const last = user?.username?.split(' ')[1] ?? ""

    const prenom = first.charAt(0).toUpperCase() + first.slice(1)
    const nom = last.toUpperCase()

    return (
        <div className={"bg-surface h-[8vh] border-b border-border items-center flex justify-between g-5 p-5 px-14"}>
            <p className="text-text font-head text-[1.9rem]">Projvia</p>
            <p className="text-muted font-body text-[1rem]">{nom + " " + prenom}</p>
        </div>
    )
}