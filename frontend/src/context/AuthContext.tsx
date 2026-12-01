import { type ReactNode, useCallback, useEffect, useState} from "react";
import axios from "axios";
import type {UserAuth} from "../types/GlobalTypes.ts";
import { AuthContext } from "../hooks/UseAuth.tsx";

let accessToken: string | null = null

const api = axios.create({ baseURL: "http://localhost:5000/api", withCredentials: true });

api.interceptors.request.use((config) => {
    if (accessToken)
        config.headers.Authorization = `Bearer ${accessToken}`;
    return config;
})

export default function AuthProvider({ children }: { children : ReactNode }) {
    const [accessKey, setAccessKey] = useState<string | null>(null)
    const [user, setUser] = useState<UserAuth | null>(null);
    const [loading, setLoading] = useState(/*true*/ false)

    //Refresh
    useEffect(() => {
        let active = true
        api.post('/me').then(({ data }) => {
            if (data) {
                setUser(data);
                active = false
            }
        }).catch(() => {
            return null
        });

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
        return () => {
            active = false;
        };
    }, [])

    //Register
    const register = useCallback(async (username: string, email: string, password: string) => {
        try {
            const {data} = await api.post('/auth/register', {username, email, password});
            accessToken = data.accessToken;
            setUser(data.user ?? null)
            setAccessKey(data.accessKey)
            setLoading(false)
            return {success: true, error: ""};
        } catch (err) {
            return {success: false, error: err?.response?.data ?? err.message};
        }
    }, [])

    //Login
    const login = useCallback(async (email: string, password: string) => {
        try {
            const {data} = await api.post('/auth/login', { email, password });
            accessToken = data.accessToken;
            setUser(data.user ?? null)
            setAccessKey(data.accessKey)
            setLoading(false)
            return {success: true, error: ""};
        } catch (err) {
            return {success: false, error: err?.response?.data ?? err.message};
        }
    }, [])

    //Logout
    const logout = useCallback(async () => {
        //API later
        setUser(null)
        setAccessKey(null)
        accessToken = null
        return
    }, [])

    return (
        <AuthContext.Provider value={{ user, accessKey: accessKey ?? "", loading, register, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}