import {type SubmitEvent, useEffect, useState} from "react"
import {useAuth} from "../hooks/UseAuth.tsx";
import {Navigate, useNavigate} from "react-router-dom";

export default function LoginFormComponent({setEmail, setPassword, email, password}: {
    setEmail: (text: string) => void,
    setPassword: (text: string) => void,
    email: string,
    password: string
}) {
    const { login, user, loading } = useAuth()

    const [error, setError] = useState<string>()
    const [isSubmitting, setIsSubmitting] = useState(false)

    const LoginSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        setError("")
        setIsSubmitting(true)

        try {
            const response = await login(email, password)
            if (!response.success) {
                setError(response.error || "Login failed")
            }
            // on success, user gets set and the <Navigate> below redirects
        } catch {
            setError("Something went wrong, please try again")
        } finally {
            setIsSubmitting(false)
        }
    }

    if (loading) return null
    if (user) return <Navigate to={user.id_org ? "/dashboard" : "/new"} replace />

    return (
        <div className="h-screen flex justify-center items-center w-1/2">
            <form method="post" onSubmit={(e) => LoginSubmit(e)}>
                <div className="flex flex-col gap-3 w-[28vw]">
                    { error && (
                        <div className="flex flex-col gap-1">
                            <p className="text-[12px] text-red-500">{error}</p>
                        </div>
                    )}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="email">Email</label>
                        <input id="email" className="rounded-sm border-gray-300 border p-2" type="email" placeholder="rayane.sirri@uit.ac.ma" onInput={(e) => setEmail(e.currentTarget.value)}/>                   </div>
                    <div className="flex flex-col gap-2">
                        <label htmlFor="password">Password</label>
                        <input id="password" className="rounded-sm border-gray-300 border p-2" required={true} type="password" placeholder="••••••••••••" onInput={(e) => setPassword(e.currentTarget.value)}/>
                    </div>
                    <div className="flex flex-col">
                        <button disabled={isSubmitting} type="submit" className="text-start bg-blue-800 border-2 p-2 px-4.5 border-transparent text-white rounded-[10px] font-normal">
                            Sign in
                        </button>
                    </div>
                </div>
            </form>
        </div>
    )
}