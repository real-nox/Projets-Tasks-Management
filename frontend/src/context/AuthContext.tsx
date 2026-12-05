import {type ReactNode, useCallback, useEffect, useMemo, useState} from "react";
import axios from "axios";
import type {status, UserAuth} from "../types/GlobalTypes.ts";
import { AuthContext } from "../hooks/UseAuth.tsx";

let accessToken: string | null = null

const api = axios.create({ baseURL: "http://localhost:5000/api", withCredentials: true });

api.interceptors.request.use((config) => {
    if (accessToken)
        config.headers.Authorization = `Bearer ${accessToken}`;
    return config;
})

const getError = (err: unknown, fallback: string) =>
    axios.isAxiosError(err) ? err.response?.data?.error ?? fallback : fallback

export default function AuthProvider({ children }: { children : ReactNode }) {
    const [accessKey, setAccessKey] = useState<string | null>(null)
    const [user, setUser] = useState<UserAuth | null>(null)
    const [status, setStatus] = useState<status>("loading")

    //Fetch current user
    const fetchMe = useCallback(async () => {
        setStatus("loading");
        try {
            const { data } = await api.get<UserAuth>("/auth/me");
            setUser(data);
            setStatus("authenticated");
        } catch (err) {
            setUser(null);
            const code = axios.isAxiosError(err) ? err.response?.status : undefined;
            setStatus(code === 401 || code === 403 ? "anonymous" : "error");
        }
    }, []);

    //Refresh
    useEffect(() => {
        fetchMe();
    }, [fetchMe])


    /* api.post('/refresh')
         .then(({ data }) => {
             if (!active) return
             accessToken = data.accessToken ?? null
             console.log(data)
             setAccessKey(accessToken)
             if (data.user) setUser(data.user)
         })
         .catch(() => {
             if (!active) return;
             accessToken = null;
             setAccessKey(null);
             setUser(null);
         })
         .finally(() => setLoading(false))
*/

    //Register
    const register = useCallback(async (username: string, email: string, password: string) => {
        try {
            const {data} = await api.post('/auth/register', {username, email, password});
            await fetchMe()
            accessToken = data.accessToken;
            setAccessKey(data.accessKey)
            return {success: true, error: ""};
        } catch (err) {
            return {success: false, error: getError(err, "Registration failed")};
        }
    }, [fetchMe])

    //Login
    const login = useCallback(async (email: string, password: string) => {
        try {
            const {data} = await api.post('/auth/login', { email, password });
            await fetchMe()
            accessToken = data.accessToken;
            setAccessKey(data.accessKey)
            return {success: true, error: ""};
        } catch (err) {
            return {success: false, error: getError(err, "Login failed")};
        }
    }, [fetchMe])

    //Logout
    const logout = useCallback(async () => {
        try {
            await api.post("/auth/logout");
        } finally {
            accessToken = null;
            setAccessKey(null);
            setUser(null);
            setStatus("anonymous");
        }
    }, []);

    const value = useMemo(
        () => ({ status, user, accessKey, register, login, logout, fetchMe }),
        [status, user, accessKey, register, login, logout, fetchMe]
    );

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}