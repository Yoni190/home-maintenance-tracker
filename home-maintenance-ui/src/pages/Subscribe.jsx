import React from 'react'
import { useEffect } from "react";


const Subscribe = () => {

    useEffect(() => {

        window.Moyasar.init({
            element: ".mysr-form",

            amount: 2900,

            currency: "SAR",

            description: "Home Maintenance Premium",

            publishable_api_key: import.meta.env.VITE_MOYASAR_PUBLIC_KEY,

            callback_url: "http://localhost:5173/payment-success",

            methods: ["creditcard"],

            supported_networks: [
                "mada",
                "visa",
                "mastercard"
            ]
        });

    }, []);

    return (
        <div className="max-w-xl mx-auto mt-10">

            <div className="bg-white rounded-2xl shadow-lg p-8">

                <h1 className="text-3xl font-bold">
                    Upgrade to Premium
                </h1>

                <p className="text-gray-500 mt-3">
                    Unlimited maintenance items and future premium features.
                </p>

                <div className="mt-8">

                    <div className="text-5xl font-bold">
                        SAR 29
                    </div>

                    <div className="text-gray-500">
                        Monthly Subscription
                    </div>

                </div>

                <div className="mysr-form mt-10"></div>

            </div>

        </div>
    );
};

export default Subscribe;