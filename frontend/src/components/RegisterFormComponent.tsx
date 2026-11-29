import {type SubmitEvent, useState} from "react"
import { Circle, CircleCheck } from "lucide-react";

interface PasswordRestrictions {
    hasUpperCase: boolean,
    hasLowerCase: boolean,
    hasNumber: boolean,
    hasSpecialChars: boolean
}

interface PasswordRules {
    id: string,
    label: string,
    isMet: (pwd: string, rule: PasswordRestrictions) => boolean
}

const passwordRules : PasswordRules[] = [
    {
        id: "uppercase",
        label: "Uppercase letter",
        isMet: (_pwd, rule) => rule.hasUpperCase
    },
    {
        id: "lowercase",
        label: "Lowercase letter",
        isMet: (_pwd, rule) => rule.hasLowerCase
    },
    {
        id: "number",
        label: "Number",
        isMet: (_pwd: string, rule) => rule.hasNumber
    },
    {
        id: "specialchars",
        label: "Special character (e.g. !?&@#$%)",
        isMet: (_pwd: string, rule) => rule.hasSpecialChars
    },
    {
        id: "length",
        label: "8 characters or more",
        isMet: (pwd: string) => pwd.length >= 8
    }
]


export default function RegisterFormComponent({setUsername, username, setEmail, email, setPassword, password}: {
    setUsername: (text: string) => void,
    setEmail: (text: string) => void,
    setPassword: (text: string) => void,
    email: string,
    password: string,
    username: string
}) {
    const [showPwdOptions, setShowPwdOptions] = useState<boolean>(false)
    const [pwdRestrictions, setPwdRestrictions] = useState({
        hasUpperCase: false,
        hasLowerCase: false,
        hasNumber: false,
        hasSpecialChars: false
    })

    const passwordChecker = (pwd: string) => {
        setPwdRestrictions({
            hasUpperCase: /[A-Z]/.test(pwd),
            hasNumber: /[0-9]/.test(pwd),
            hasLowerCase: /[a-z]/.test(pwd),
            hasSpecialChars: /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?~`]/.test(pwd),
        });
        setPassword(pwd);
    };

    const allRulesMet = passwordRules.every((rule) =>
        rule.isMet(password, pwdRestrictions)
   )
    const RegisterSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()

        console.log(password, email, username)

        try {
            const res = await fetch("http://localhost:5000/api/auth/login", {
                method: "POST",
                headers: { "Content-Type" : "application/json"},
                body: JSON.stringify({
                    email,
                    password,
                    username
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
        <form method="post" onSubmit={(e) => RegisterSubmit(e)}>
            <div className="flex flex-col gap-3 w-[28vw]">
                <div className="flex flex-col gap-2">
                    <label htmlFor="username">Username</label>
                    <input id="username" className="rounded-[10px] border-gray-300 border p-2" type="text" placeholder="Rayane SIRRI" onInput={(e) => setUsername(e.currentTarget.value)}/>                   </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="email">Email</label>
                    <input id="email" className="rounded-[10px] border-gray-300 border p-2" type="email" placeholder="rayane.sirri@uit.ac.ma" onInput={(e) => setEmail(e.currentTarget.value)}/>                   </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="password">Password</label>
                    <input id="password" className="rounded-[10px] border-gray-300 border p-2" required={true} type="password" placeholder="••••••••••••" onFocus={() => setShowPwdOptions(true)} onInput={(e) => passwordChecker(e.currentTarget.value)}/>
                </div>
                {showPwdOptions && (
                <ul className="space-y-1.5 text-sm">
                        {
                            passwordRules.map((rule, i) => {
                                const isMet = rule.isMet(password, pwdRestrictions);
                                const Icon = isMet ? CircleCheck : Circle
                                return (
                                    <li key={i}
                                        className={`flex items-center gap-2 transition-colors ${ isMet ? "text-emerald-600" : "text-muted-foreground"}`}
                                    >
                                        <Icon className="h-4 w-4 shrink-0" aria-hidden="true"/>
                                        <span>{rule.label}</span>
                                    </li>
                                )
                            })
                        }
                </ul>
                )}
                <div className="flex flex-col pt-1">
                    <button disabled={!allRulesMet} type="submit" className="bg-blue-800 border-2 p-2 px-4.5 border-transparent text-white rounded-[10px] font-normal cursor-pointer transition-colors duration-150 enabled:hover:bg-blue-700 disabled:opacity-70">
                        Sign in
                    </button>
                </div>
            </div>
        </form>
    )
}