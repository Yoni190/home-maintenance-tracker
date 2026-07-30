import axios from "./axios";

const dashboardService = {
    async getDashboard() {
        const response = await axios.get("/Dashboard");
        return response.data;
    }
};

export default dashboardService;