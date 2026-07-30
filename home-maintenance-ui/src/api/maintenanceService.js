import axios from "./axios";

const maintenanceService = {
    async getItems() {
        const response = await axios.get('/MaintenanceItem');
        return response.data;
    },
    async createItem(data) {
        await axios.post('/MaintenanceItem', data)
    }
};

export default maintenanceService;