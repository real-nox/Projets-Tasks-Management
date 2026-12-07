import axios from "axios";
import type {UserOrganizations} from "../types/GlobalTypes.ts";

const orgAPI = axios.create({baseURL: "http://localhost:5000/api/organization", withCredentials: true})

export const createOrg = async (name: string, slang: string) => {
    try {
        const result = await orgAPI.post("/create", {name, slang});
        return result.data;
    } catch (error: any) {
        throw error;
    }
};

export const getOrg: () => Promise<UserOrganizations[] | null> = async () => {
    const result = await orgAPI.get("/");
    return result.data;
};