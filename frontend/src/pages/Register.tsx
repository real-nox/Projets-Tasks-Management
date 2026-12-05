import RegisterFormComponent from "../components/auth/RegisterFormComponent.tsx";
import {useState} from "react";
import LeftSideAuthComponent from "../components/auth/LeftSideAuthComponent.tsx";

export default function Register() {
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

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