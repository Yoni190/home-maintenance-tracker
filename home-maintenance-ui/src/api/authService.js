import axios from "./axios";

export async function login(data) {
    const response = await axios.post('auth/login', data)
    return response.data
}