import axios from "./axios";

const categoryService = {
    async getCategories() {
        const response = await axios.get("/Categories");
        return response.data;
    }
};

export default categoryService;