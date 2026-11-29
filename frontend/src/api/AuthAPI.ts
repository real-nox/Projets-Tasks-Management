import axios from "axios";

export const registerAPI = async (username: string, email: string, password: string) => {
    try {
        return (await axios.post("http://localhost:5000/api/auth/register", {
            username, email, password,
        }, {
            withCredentials: true,
        })).data;
    } catch (error) {
        return error?.response.data
    }
}