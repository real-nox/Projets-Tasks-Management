import RegisterFormComponent from "../components/auth/RegisterFormComponent.tsx";
import {useState} from "react";
import LeftSideAuthComponent from "../components/auth/LeftSideAuthComponent.tsx";
import {useAuth} from "../hooks/UseAuth.tsx";
import {Navigate} from "react-router-dom";

export default function Register() {
    const {user} = useAuth()
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    if (user) return <Navigate to={user.id_org ? "/" : "/new"} replace />

    return (
        <div className="bg-bg h-screen flex justify-center items-center">
            <RegisterFormComponent
                email={email}
                password={password}
                setUsername={setUsername}
                username={username}
                setPassword={setPassword}
                setEmail={setEmail}
            />
            <LeftSideAuthComponent />
        </div>
    )
}