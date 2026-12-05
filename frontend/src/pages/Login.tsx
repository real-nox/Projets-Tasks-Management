import LoginFormComponent from "../components/auth/LoginFormComponent.tsx";
import {useState} from "react";
import LeftSideAuthComponent from "../components/auth/LeftSideAuthComponent.tsx";

export default function LoginPage() {
    const [email, setEmail] = useState<string>("");
    const [password , setPassword] = useState<string>("")

    return (
        <div className="bg-bg h-screen flex justify-center items-center">
            <LoginFormComponent email={email} setEmail={setEmail} setPassword={setPassword} password={password} />
            <LeftSideAuthComponent />
        </div>
    )
}