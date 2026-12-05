import {useEffect, useState} from "react";
import "../../public/authLoader.css";

const STEPS = ["Checking session", "Loading workspace", "Almost there"];

export default function AuthLoader({ error = false, onRetry, stepMs = 2800, timeoutMs = 10000 }:
{error?: boolean, onRetry?: () => Promise<void>, stepMs?: number, timeoutMs?: number}) {
    const [step, setStep] = useState(0);
    const [slow, setSlow] = useState(false);

    useEffect(() => {
        if (error) return;
        const id = setInterval(() => setStep((s) => (s + 1) % STEPS.length), stepMs);
        return () => clearInterval(id);
    }, [error, stepMs]);

    useEffect(() => {
        if (error) return;
        const id = setTimeout(() => setSlow(true), timeoutMs);
        return () => clearTimeout(id);
    }, [error, timeoutMs]);

    const failed = error || slow;
    const message = error
        ? "Can't reach the server"
        : slow
            ? "This is taking longer than usual"
            : STEPS[step];

    return (
        <div className="auth-loader" role="status" aria-live="polite">
            <div className="auth-loader__brand">Projvia</div>

            <svg
                className="auth-loader__pen"
                width="220"
                height="66"
                viewBox="0 0 200 60"
                aria-hidden="true"
            >
                <path
                    className={`auth-loader__sig${failed ? " is-still" : ""}`}
                    pathLength="1"
                    d="M10 40 C 25 8, 38 8, 32 36 S 48 52, 62 26 S 82 14, 87 38 S 107 46, 122 22 C 132 8, 142 30, 152 38 S 177 30, 190 26"
                />
                <path
                    className={`auth-loader__line${failed ? " is-still" : ""}`}
                    pathLength="1"
                    d="M10 54 L190 54"
                />
            </svg>

            <p className="auth-loader__msg">
                {message}
                {!failed && <span className="auth-loader__cursor" aria-hidden="true"/>}
            </p>

            {failed && onRetry && (
                <button type="button" className="auth-loader__retry" onClick={onRetry}>
                    Try again
                </button>
            )}
        </div>
    );
}