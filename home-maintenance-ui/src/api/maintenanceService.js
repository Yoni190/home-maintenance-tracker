import axios from "./axios";

const maintenanceService = {
    async getItems() {
        const response = await axios.get('/MaintenanceItem');
        return response.data;
    }
};

export default maintenanceService;