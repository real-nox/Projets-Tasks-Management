import { useRef, useState, type ClipboardEvent, type KeyboardEvent } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/UseAuth.tsx";
import axios from "axios";

const LENGTH = 6;
const EMPTY = Array<string>(LENGTH).fill("");

export default function VerifyEmail() {
    const { user, fetchMe, logout } = useAuth();
    const [digits, setDigits] = useState<string[]>(EMPTY);
    const [message, setMessage] = useState("");
    const refs = useRef<(HTMLInputElement | null)[]>([]);

    if (user?.isActivated) return <Navigate to="/" replace />;

    const verify = async (code: string) => {
        setMessage("");
        try {
            await axios.post("http://localhost:5000/api/verify", { code }, { withCredentials: true});
            await fetchMe();
        } catch {
            setMessage("Wrong or expired code.");
            setDigits(EMPTY);
            refs.current[0]?.focus();
        }
    };

    const update = (next: string[]) => {
        setDigits(next);
        if (next.every(Boolean)) verify(next.join(""));
    };

    const handleChange = (i: number, value: string) => {
        const digit = value.replace(/\D/g, "").slice(-1);
        const next = [...digits];
        next[i] = digit;
        update(next);
        if (digit && i < LENGTH - 1) refs.current[i + 1]?.focus();
    };

    const handleKeyDown = (i: number, e: KeyboardEvent) => {
        if (e.key === "Backspace" && !digits[i] && i > 0) refs.current[i - 1]?.focus();
    };

    const handlePaste = (e: ClipboardEvent) => {
        e.preventDefault();
        const text = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, LENGTH);
        if (text) update(Array.from({ length: LENGTH }, (_, i) => text[i] ?? ""));
    };

    const resend = async () => {
        try {
            await axios.post("http://localhost:5000/api/verify/resend", {}, {withCredentials: true});
            setMessage("A new code was sent.");
        } catch {
            setMessage("Could not send the code. Try again later.");
        }
    };

    return (
        <main className="min-h-screen bg-bg px-6 py-5 text-text">
            <p className="font-head text-[1.4rem]">Projvia</p>

            <section className="mx-auto mt-16 w-full max-w-105">
                <h1 className="mb-2 font-head text-[1.75rem] font-medium">Enter the 6-digit code</h1>
                <p className="mb-4 text-muted">
                    We sent it to <span className="font-mono text-text">{user?.email}</span>. It expires in 10 minutes.
                </p>

                <div className="mb-3 flex gap-2">
                    {digits.map((digit, i) => (
                        <input
                            key={i}
                            ref={(el) => {
                                refs.current[i] = el;
                            }}
                            value={digit}
                            onChange={(e) => handleChange(i, e.target.value)}
                            onKeyDown={(e) => handleKeyDown(i, e)}
                            onPaste={handlePaste}
                            onFocus={(e) => e.target.select()}
                            inputMode="numeric"
                            autoComplete={i === 0 ? "one-time-code" : "off"}
                            maxLength={1}
                            autoFocus={i === 0}
                            aria-label={`Digit ${i + 1} of ${LENGTH}`}
                            className="h-14 w-full max-w-12 flex-1 rounded border border-border bg-surface text-center font-mono text-[22px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                        />
                    ))}
                </div>

                <p role="status" className="mb-4 min-h-5 text-[13px] text-danger">
                    {message}
                </p>

                <div className="flex gap-4 text-[13px]">
                    <button type="button" onClick={resend} className="underline underline-offset-4">
                        Resend code
                    </button>
                    <button type="button" onClick={() => logout()} className="underline underline-offset-4">
                        Log out
                    </button>
                </div>
            </section>
        </main>
    );
}