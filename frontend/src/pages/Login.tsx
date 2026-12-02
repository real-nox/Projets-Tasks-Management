import LoginFormComponent from "../components/LoginFormComponent.tsx";
import {useEffect, useState} from "react";
import LeftSideAuthComponent from "../components/LeftSideAuthComponent.tsx";
import {useAuth} from "../hooks/UseAuth.tsx";
import {Navigate} from "react-router-dom";

export default function LoginPage() {
    const [email, setEmail] = useState<string>("");
    const [password , setPassword] = useState<string>("")

    const { user } = useAuth();

    if (user) return <Navigate to={user.id_org ? '/dashboard' : '/new'} replace />

    return (
        <div className="h-screen flex justify-center items-center">
            <LoginFormComponent email={email} setEmail={setEmail} setPassword={setPassword} password={password} />
            {/*<p>Hi</p>
            <br/>
            <br/>
            <button type="submit" className="bg-blue-800 border-2 p-2 px-4.5 border-transparent text-white rounded-[10px] font-normal">Create project</button>
            <button type="submit" className="border-2 p-2 px-4.5 border-gray-300 text-black rounded-[10px] font-normal">Cancel</button>
            <button type="submit" className="bg-red-700 border-2 p-2 px-4.5 border-transparent text-white rounded-[10px] font-normal">Delete organization</button>
            <button type="submit" className="bg-gray-300 border-2 p-2 px-4.5 border-transparent text-gray-800 rounded-[10px] font-normal">Owner only</button>*/}
            <LeftSideAuthComponent />
        </div>
    )
}