import React, { useState } from "react";
import authService from "../api/authService";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import LoadingSpinner from "../components/LoadingSpinner";
import PageTitle from "../components/PageTitle";


const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const navigate = useNavigate();

    const { login } = useAuth();

    const handleLogin = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError('')

        try {
            const response = await authService.login({
                email,
                password,
            });

            login(response.token);
            navigate("/");
        } catch (error) {
            setError(
                error.response?.data?.message || 'Something went wrong. Please try again.'
            )
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <PageTitle title="Login" />
            <div className="min-h-screen bg-gray-100 flex items-center justify-center px-6">

                <div className="w-full max-w-md">

                    <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8">

                        <div className="text-center mb-8">

                            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-gray-900 text-white text-xl font-bold">
                                HM
                            </div>

                            <h1 className="mt-5 text-3xl font-bold text-gray-900">
                                Welcome back
                            </h1>

                            <p className="mt-2 text-gray-500">
                                Sign in to manage your home maintenance schedule.
                            </p>

                        </div>

                        {error && (
                            <div className="mb-5 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                                {error}
                            </div>
                        )}
                        <form
                            onSubmit={handleLogin}
                            className="space-y-5"
                        >

                            <div>

                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="john@example.com"
                                    required
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                                />

                            </div>

                            <div>

                                <div className="flex justify-between mb-2">

                                    <label className="text-sm font-medium text-gray-700">
                                        Password
                                    </label>

                                    <button
                                        type="button"
                                        className="text-sm text-gray-500 hover:text-gray-900"
                                    >
                                        Forgot password?
                                    </button>

                                </div>

                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    required
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                                />

                            </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full rounded-lg bg-gray-900 py-3 font-medium text-white transition hover:bg-gray-800 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {loading ? (
                                        <LoadingSpinner />
                                    ) : (
                                        "Sign In"
                                    )}
                                </button>

                        </form>

                        <div className="mt-8 border-t pt-6 text-center">

                            <p className="text-gray-600">
                                Don't have an account?{" "}
                                <Link
                                    to="/register"
                                    className="font-semibold text-gray-900 hover:underline"
                                >
                                    Create an account
                                </Link>
                            </p>

                        </div>

                    </div>

                    <p className="mt-6 text-center text-sm text-gray-500">
                        Home Maintenance Tracker
                    </p>
                    <a href="https://www.flaticon.com/free-icons/home-repair" title="home repair icons" className="block text-center">Home repair icons created by Magnific - Flaticon</a>

                </div>

            </div>
        </>
    );
};

export default Login;