import {type SubmitEvent, useState} from "react"
import {useAuth} from "../../hooks/UseAuth.tsx";
import {Navigate} from "react-router-dom";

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
                    <div className="flex flex-col gap-2">
                        <h1 className={"font-head text-[70px]"}>Login In</h1>
                    </div>
                    { error && (
                        <div className="flex flex-col gap-1 text-center">
                            <p className="text-[20px] text-danger font-head">{error}</p>
                        </div>
                    )}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="email" className={"text-text font-body"}>Email</label>
                        <input id="email" className="bg-surface rounded border border-border p-2 font-body" type="email" placeholder="rayane.sirri@uit.ac.ma" onInput={(e) => setEmail(e.currentTarget.value)}/>                   </div>
                    <div className="flex flex-col gap-2">
                        <label htmlFor="password" className={"text-text font-body"}>Password</label>
                        <input id="password" className="bg-surface rounded border border-border p-2 font-body" required={true} type="password" placeholder="••••••••••••" onInput={(e) => setPassword(e.currentTarget.value)}/>
                    </div>
                    <div className="flex flex-col pt-2">
                        <button disabled={isSubmitting} type="submit" className="text-on-primary bg-primary p-2 px-4.5 rounded border border-transparent font-body cursor-pointer enabled:hover:bg-muted transition duration-500">
                            Sign in
                        </button>
                    </div>
                    <div className="flex flex-col pt-2">
                        <span className={"text-muted text-sm"}>New to Projvia? <a href="/register" className={"underline text-primary"}> Create a new account?</a> </span>
                    </div>
                </div>
            </form>
        </div>
    )
}