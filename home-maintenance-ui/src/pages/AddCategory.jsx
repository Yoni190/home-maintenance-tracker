import { useState } from "react";
import { useNavigate } from "react-router-dom";
import categoryService from "../api/categoryService";
import PageTitle from "../components/PageTitle";


const AddCategory = () => {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        description: ""
    });
    const [error, setError] = useState('')

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError('')

            await categoryService.createCategory(form);

            navigate("/categories");
        } catch (err) {
            setError( error.response?.data?.message || "Something went wrong. Please try again." );
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <PageTitle title="Add Category" />
            <div className="max-w-3xl mx-auto p-8">

                <div className="mb-8">

                    <h1 className="text-3xl font-bold text-gray-800">
                        Add Category
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Create a category to organize your maintenance items.
                    </p>

                </div>

                {error && ( <div className="mb-5 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700"> {error} </div> )}
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-6"
                    >

                        <div>

                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Category Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                placeholder="e.g. HVAC"
                                required
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />

                        </div>

                        <div>

                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Description
                            </label>

                            <textarea
                                rows="5"
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                placeholder="Describe what belongs in this category..."
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />

                        </div>

                        <div className="flex justify-end gap-4 pt-4">

                            <button
                                type="button"
                                onClick={() => navigate("/categories")}
                                className="px-6 py-3 rounded-lg border border-gray-300 hover:bg-gray-100 transition"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={loading}
                                className="px-6 py-3 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition disabled:bg-indigo-300"
                            >
                                {loading ? "Creating..." : "Create Category"}
                            </button>

                        </div>

                    </form>

                </div>

            </div>
        </>
    );
};

export default AddCategory;