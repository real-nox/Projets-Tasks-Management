import axios from "axios";

const orgAPI = axios.create({baseURL: "http://localhost:5000/api/organization", withCredentials: true})

export const createOrg = async (name: string, slang: string) => {
    try {
        const result = await orgAPI.post("/create", {name, slang});
        return result.data;
    } catch (error: any) {
        // Pass the actual error so the caller can handle it
        throw error;  // or: return Promise.reject(error);
    }
};

const dashAPI = axios.create({baseURL: "http://localhost:5000/api/dashboard", withCredentials: true})

export const getOrg = async () => {
    const result = await dashAPI.get("/");
    return result.data;
};