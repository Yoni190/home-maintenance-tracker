import axios from "./axios";

export async function login(data) {
    const response = await axios.post('auth/login', data)
    console.log(response)
    return response.data
}