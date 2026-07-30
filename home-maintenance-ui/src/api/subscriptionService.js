import axios from "./axios";

const subscriptionService = {
    async getStatus() {
        const response = await axios.get("/subscription/status");
        return response.data;
    }
};

export default subscriptionService;