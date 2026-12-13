import type {UserOrganizations} from "../types/GlobalTypes.ts";
import axios from "axios";

const projectsApi = axios.create({baseURL: "http://localhost:5000/api/organization/projects", withCredentials: true});

export const getOrgProjectsByUser = async (organizationUser: UserOrganizations) =>
    await projectsApi.post("/", organizationUser)

export const getProjectById = async (id: number,) =>
    await projectsApi.post(`/${id}`)