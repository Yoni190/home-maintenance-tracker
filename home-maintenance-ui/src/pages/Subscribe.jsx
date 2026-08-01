import React, { useState } from 'react'
import { useEffect } from "react";
import subscriptionService from '../api/subscriptionService';
import PageTitle from '../components/PageTitle';



const Subscribe = () => {
    const [loading, setLoading] = useState(true);
    const [subscription, setSubscription] = useState(null);

    useEffect(() => {
        loadSubscription();
    }, []);

    const loadSubscription = async () => {
        try {
            const data = await subscriptionService.getStatus();
            setSubscription(data);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
            if (loading) return;

            if (subscription?.isSubscribed) return;

            window.Moyasar.init({
                element: ".mysr-form",
                amount: 2900,
                currency: "SAR",
                description: "Home Maintenance Premium",
                publishable_api_key: import.meta.env.VITE_MOYASAR_PUBLIC_KEY,
                callback_url: "https://home-maintenance-tracker-ui.vercel.app/payment-success",
                methods: ["creditcard"],
                supported_networks: [
                    "mada",
                    "visa",
                    "mastercard"
                ]
            });

        }, [loading, subscription]);

        if (loading) {
            return (
                <div className="text-center py-20">
                    Loading...
                </div>
            );
        }

        if (subscription?.isSubscribed) {
            return (
                <div className="max-w-xl mx-auto mt-10">
                    <div className="bg-white rounded-2xl shadow-lg p-8 text-center">

                        <div className="text-6xl mb-4">
                            ✅
                        </div>

                        <h1 className="text-3xl font-bold text-green-600">
                            Premium Active
                        </h1>

                        <p className="mt-4 text-gray-600">
                            You already have an active Premium subscription.
                        </p>

                        <div className="mt-6 inline-block bg-green-100 text-green-700 px-5 py-2 rounded-full">
                            Expires on{" "}
                            {new Date(subscription.expiresAt).toLocaleDateString()}
                        </div>

                    </div>
                </div>
            );
        }
    return (
        <>
            <PageTitle title="Subscribe" />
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
        </>
    );
};

export default Subscribe;