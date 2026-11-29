import type { SubmitEvent } from "react"

export default function LoginFormComponent({setEmail, setPassword, email, password}: {
    setEmail: (text: string) => void,
    setPassword: (text: string) => void,
    email: string,
    password: string
}) {

    //To completed later like register

    const LoginSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()

        console.log(password, email)

        try {
            const res = await fetch("http://localhost:5000/api/auth/login", {
                method: "POST",
                headers: { "Content-Type" : "application/json"},
                body: JSON.stringify({
                    "email": email,
                    "password": password
                }),
                credentials: "include"
            })

            if (!res.ok) {
                return false
            }
            const result = await res.json();

            console.log(result)
        } catch (error) {
            console.error(error)
        }
    }
    return (
        <div className="h-screen flex justify-center items-center w-1/2">
            <form method="post" onSubmit={(e) => LoginSubmit(e)}>
                <div className="flex flex-col gap-3 w-[28vw]">
                    <div className="flex flex-col gap-2">
                        <label htmlFor="email">Email</label>
                        <input id="email" className="rounded-sm border-gray-300 border p-2" type="email" placeholder="rayane.sirri@uit.ac.ma" onInput={(e) => setEmail(e.currentTarget.value)}/>                   </div>
                    <div className="flex flex-col gap-2">
                        <label htmlFor="password">Password</label>
                        <input id="password" className="rounded-sm border-gray-300 border p-2" required={true} type="password" placeholder="••••••••••••" onInput={(e) => setPassword(e.currentTarget.value)}/>
                    </div>
                    <div className="flex flex-col">
                        <button type="submit" className="text-start bg-blue-800 border-2 p-2 px-4.5 border-transparent text-white rounded-[10px] font-normal">
                            Sign in
                        </button>
                    </div>
                </div>
            </form>
        </div>
    )
}