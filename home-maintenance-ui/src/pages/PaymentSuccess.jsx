import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import paymentService from "../api/paymentService";

const PaymentSuccess = () => {
    const [searchParams] = useSearchParams();

    const paymentId = searchParams.get("id");

    const [loading, setLoading] = useState(true);
    const [success, setSuccess] = useState(false);
    const [message, setMessage] = useState("");

    useEffect(() => {
        verifyPayment();
    }, []);

    const verifyPayment = async () => {
        if (!paymentId) {
            setMessage("Invalid payment.");
            setLoading(false);
            return;
        }

        try {
            const response = await paymentService.verifyPayment(paymentId);

            setSuccess(true);
            setMessage(response.message);
        } catch (error) {
            console.error(error);

            setSuccess(false);

            setMessage(
                error.response?.data ||
                "Unable to verify your payment."
            );
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-[70vh]">
                <div className="text-center">
                    <div className="text-5xl mb-4">⏳</div>
                    <h2 className="text-2xl font-bold">
                        Verifying your payment...
                    </h2>
                    <p className="text-gray-500 mt-2">
                        Please wait.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex items-center justify-center h-[70vh]">
            <div className="bg-white shadow-lg rounded-xl p-10 w-full max-w-md text-center">

                {success ? (
                    <>
                        <div className="text-6xl mb-4">✅</div>

                        <h1 className="text-3xl font-bold text-green-600">
                            Payment Successful
                        </h1>

                        <p className="mt-4 text-gray-600">
                            {message}
                        </p>

                        <Link
                            to="/"
                            className="inline-block mt-8 bg-[#111827] hover:bg-[#1f2937] text-white px-6 py-3 rounded-lg"
                        >
                            Go to Dashboard
                        </Link>
                    </>
                ) : (
                    <>
                        <div className="text-6xl mb-4">❌</div>

                        <h1 className="text-3xl font-bold text-red-600">
                            Verification Failed
                        </h1>

                        <p className="mt-4 text-gray-600">
                            {message}
                        </p>

                        <Link
                            to="/subscribe"
                            className="inline-block mt-8 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg"
                        >
                            Try Again
                        </Link>
                    </>
                )}

            </div>
        </div>
    );
};

export default PaymentSuccess;