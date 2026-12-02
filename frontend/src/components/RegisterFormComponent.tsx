import {type SubmitEvent, useState} from "react"
import { Circle, CircleCheck } from "lucide-react";
import type {PasswordRestrictions, PasswordRules} from "../types/PasswordInterfaces.ts";
import {useAuth} from "../hooks/UseAuth.tsx";
import {Navigate} from "react-router-dom";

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
    const { register, loading, user } = useAuth()
    const [showPwdOptions, setShowPwdOptions] = useState<boolean>(false)
    const [pwdRestrictions, setPwdRestrictions] = useState<PasswordRestrictions>({
        hasUpperCase: false,
        hasLowerCase: false,
        hasNumber: false,
        hasSpecialChars: false
    })
    const [errors, setErrors] = useState({
        usernameError: "",
        emailError: "",
        passwordError: "",
        serverError: ""
    });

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
        setErrors(() => (
            {
                emailError: !email ? "Email is required" : "",
                passwordError: !password ? "Password is required" : "",
                usernameError: !username ? "Username is required" : "",
                serverError: ""
            }
        ))

        if (errors.usernameError || errors.emailError || errors.passwordError || !allRulesMet) {
            return;
        }

        try {
            const response = await register(username, email, password)
            if (response?.error) {
                setErrors((prevState) => ({
                    ...prevState,
                    serverError: response?.error
                }))
            }
        } catch {
            setErrors((prevState) => (
                {
                    ...prevState,
                    serverError: "Something went wrong, please try again",
                }));
        }
    }

    if (loading) return null
    if (user) return <Navigate to={user.id_org ? "/dashboard" : "/new"} replace />

    return (
        <div className="h-screen flex justify-center items-center w-1/2">

            <form method="post" onSubmit={(e) => RegisterSubmit(e)}>
                <div className="flex flex-col gap-3 w-[28vw]">
                    <div className="flex flex-col gap-3 w-[28vw] pb-4">
                        <p className="text-4xl">Welcome register</p>
                    </div>
                    {
                        errors.serverError && (
                            <div className="flex flex-col gap-1">
                                <p className="text-[12px] text-red-500">{errors.serverError}</p>
                            </div>
                        )}

                    <div className="flex flex-col gap-1">
                        <label htmlFor="username">Username</label>
                        <input id="username" className="rounded-[10px] border-gray-300 border p-2" type="text" placeholder="Rayane SIRRI" onInput={(e) => setUsername(e.currentTarget.value)}/>                   </div>
                        {errors.usernameError && (<p className="text-[12px] text-red-500">{errors.usernameError}</p>)}
                    <div className="flex flex-col gap-1">
                        <label htmlFor="email">Email</label>
                        <input id="email" className="rounded-[10px] border-gray-300 border p-2" type="email" placeholder="rayane.sirri@uit.ac.ma" onInput={(e) => setEmail(e.currentTarget.value)}/>                   </div>
                        {errors.emailError && (<p className="text-[12px] text-red-500">{errors.emailError}</p>)}
                    <div className="flex flex-col gap-1">
                        <label htmlFor="password">Password</label>
                        <input id="password" className="rounded-[10px] border-gray-300 border p-2" type="password" placeholder="••••••••••••" onFocus={() => setShowPwdOptions(true)} onInput={(e) => passwordChecker(e.currentTarget.value)}/>
                        {errors.passwordError && (<p className="text-[12px] text-red-500">{errors.passwordError}</p>)}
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
                    <div className="flex flex-col pt-1 pb-5">
                        <button type="submit" className="bg-blue-800 border-2 p-2 px-4.5 border-transparent text-white rounded-[10px] font-normal cursor-pointer transition-colors duration-150 enabled:hover:bg-blue-700 disabled:opacity-70">
                            Create account
                        </button>
                    </div>
                    <div className="flex flex-col gap-2 text-center">
                        <span className="text-sm">Have an accout? <a href="/login" className="text-blue-500 underline">Sign up</a></span>
                    </div>
                </div>
            </form>
        </div>
    )
}