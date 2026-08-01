import React, { useState } from "react";
import authService from "../api/authService";
import { Link, useNavigate } from "react-router-dom";
import LoadingSpinner from "../components/LoadingSpinner";
import PageTitle from "../components/PageTitle";


const Register = () => {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();

        setLoading(true)
        setError('')

        try {
            await authService.register({
                firstName,
                lastName,
                email,
                password,
            });

            navigate("/login");
        } catch (error) {
            setError( error.response?.data?.message || "Something went wrong. Please try again." );
        } finally {
            setLoading(false)
        }
    };

    return (
        <>
            <PageTitle title="Register" />
            <div className="min-h-screen bg-gray-100 flex items-center justify-center px-6 py-10">

                <div className="w-full max-w-md">

                    <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8">

                        <div className="text-center mb-8">

                            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-gray-900 text-white text-xl font-bold">
                                HM
                            </div>

                            <h1 className="mt-5 text-3xl font-bold text-gray-900">
                                Create your account
                            </h1>

                            <p className="mt-2 text-gray-500">
                                Start organizing your home maintenance in minutes.
                            </p>

                        </div>

                        {error && ( <div className="mb-5 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700"> {error} </div> )}
                        <form
                            onSubmit={handleRegister}
                            className="space-y-5"
                        >

                            <div className="grid grid-cols-2 gap-4">

                                <div>

                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        First Name
                                    </label>

                                    <input
                                        type="text"
                                        value={firstName}
                                        onChange={(e) => setFirstName(e.target.value)}
                                        placeholder="John"
                                        required
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                                    />

                                </div>

                                <div>

                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Last Name
                                    </label>

                                    <input
                                        type="text"
                                        value={lastName}
                                        onChange={(e) => setLastName(e.target.value)}
                                        placeholder="Doe"
                                        required
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                                    />

                                </div>

                            </div>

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

                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Password
                                </label>

                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Create a secure password"
                                    required
                                    minLength={8}
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10"
                                />

                                <p className="mt-2 text-sm text-gray-500">
                                    Use at least 8 characters for better security.
                                </p>

                            </div>

                            <button type="submit" disabled={loading} className="w-full rounded-lg bg-gray-900 py-3 font-medium text-white transition hover:bg-gray-800 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed" > {loading ? ( <LoadingSpinner /> ) : ( "Create Account" )} </button>

                        </form>

                        <div className="mt-8 border-t pt-6 text-center">

                            <p className="text-gray-600">
                                Already have an account?{" "}
                                <Link
                                    to="/login"
                                    className="font-semibold text-gray-900 hover:underline"
                                >
                                    Sign In
                                </Link>
                            </p>

                        </div>

                    </div>

                    <p className="mt-6 text-center text-sm text-gray-500">
                        Home Maintenance Tracker
                    </p>

                </div>

            </div>
        </>
    );
};

export default Register;