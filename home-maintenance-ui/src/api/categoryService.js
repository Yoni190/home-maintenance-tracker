import axios from "./axios";

const categoryService = {
    async getCategories() {
        const response = await axios.get('/categories');
        return response.data;
    },

    async deleteCategory(id) {
        await axios.delete(`/categories/${id}`)
    },

    async createCategory(data) {
        const response = await axios.post("/categories", data);
        return response.data;
    },
    async getCategoryById (id) {
        const response = await axios.get(`/categories/${id}`);
        return response.data;
    },
    async updateCategory(id, data) {
        const response = await axios.patch(`/categories/${id}`, data)
        return response.data
    } 
};

export default categoryService;