import LoginFormComponent from "../components/auth/LoginFormComponent.tsx";
import {useState} from "react";
import LeftSideAuthComponent from "../components/auth/LeftSideAuthComponent.tsx";
import {useAuth} from "../hooks/UseAuth.tsx";
import {Navigate} from "react-router-dom";

export default function LoginPage() {
    const {user} = useAuth()
    const [email, setEmail] = useState<string>("");
    const [password , setPassword] = useState<string>("")

    if (user) return <Navigate to={user.id_org ? "/" : "/new"} replace />

    return (
        <div className="bg-bg h-screen flex justify-center items-center">
            <LoginFormComponent email={email} setEmail={setEmail} setPassword={setPassword} password={password} />
            <LeftSideAuthComponent />
        </div>
    )
}