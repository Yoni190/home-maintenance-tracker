import axios from "./axios";

const paymentService = {
    async verifyPayment(paymentId) {
        const response = await axios.post("/payments/verify", {
            paymentId
        });

        return response.data;
    }
};

export default paymentService;