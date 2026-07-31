import axios from "./axios";

const authService = {
    async login(data) {
        const response = await axios.post("auth/login", data);
        return response.data;
    },
    async register(data) {
        await axios.post("auth/register", data)
    }
};

export default authService;