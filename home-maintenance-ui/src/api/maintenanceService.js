import axios from "./axios";

const maintenanceService = {
    async getItems() {
        const response = await axios.get('/MaintenanceItem');
        return response.data;
    },
    async createItem(data) {
        await axios.post('/MaintenanceItem', data)
    },
    async deleteItem(id) {
        await axios.delete(`/MaintenanceItem/${id}`)
    },
    async completeItem(id) {
        await axios.post(`/MaintenanceItem/${id}/complete`)
    },
    async getItem(id) {
        const response = await axios.get(`/MaintenanceItem/${id}`);
        return response.data;
    },

    async updateItem(id, data) {
        const response = await axios.patch(`/MaintenanceItem/${id}`, data);
        return response.data;
    },
    
};

export default maintenanceService;