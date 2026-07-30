import axios from "./axios";

const categoryService = {
    async getCategories() {
        const response = await axios.get('/categories');
        return response.data;
    },

    async deleteCategory(id) {
        await axios.delete(`/categories/${id}`)
    }
};

export default categoryService;