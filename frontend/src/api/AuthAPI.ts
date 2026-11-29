import axios from "axios";

export const registerAPI = async (email: string, password: string, username: string) => {
    try {
        const res = await axios.post("http://localhost:5000/api/auth/register", {
            username,
            email,
            password,
        })

        console.log(res)
        /*if (res.status !== 200) {
            return false
        }
        const result = await res.data();

        console.log(result)*/
    } catch (error) {
        console.error(error)
    }
}