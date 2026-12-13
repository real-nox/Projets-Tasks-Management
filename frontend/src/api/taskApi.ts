import axios from "axios";

const tasksApi = axios.create({baseURL: "http://localhost:5000/api/project/task", withCredentials: true});

export const updateTaskStatus = async (id: number, status: string) =>
    await tasksApi.patch(`/${id}`, {status})