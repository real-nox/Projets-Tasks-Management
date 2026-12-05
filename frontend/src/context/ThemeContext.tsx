import {type ReactNode, useEffect, useState} from "react";
import type {Themes} from "../types/GlobalTypes.ts";
import {ThemeContext} from "../hooks/UseTheme.tsx";

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setTheme] = useState<Themes>(() => {
        const saved = localStorage.getItem("theme") as Themes | null;
        if (saved === "light" || saved === "dark")
            return saved;
        return window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark" : "light"
    })

    useEffect(() => {
        const root = document.documentElement
        if (theme === "dark") {
            root.setAttribute("data-theme", theme)
            root.classList.add("dark")
        } else {
            root.removeAttribute("data-theme")
            root.classList.remove("dark")
        }
        localStorage.setItem("theme", theme)
    }, [theme]);

    const toggleTheme = () => setTheme((prevState) =>
        (prevState === "light" ? "dark" : "light"))

    return <ThemeContext.Provider value={{theme, setTheme, toggleTheme}}>
        {children}
    </ThemeContext.Provider>

}