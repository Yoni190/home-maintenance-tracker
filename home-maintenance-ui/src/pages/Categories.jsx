import { useEffect, useState } from "react";
import categoryService from "../api/categoryService";
import { Link } from "react-router-dom";
import subscriptionService from "../api/subscriptionService";
import PageTitle from "../components/PageTitle";


const Categories = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isSubscribed, setIsSubscribed] = useState(false);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [categoryData, subscriptionData] = await Promise.all([
                categoryService.getCategories(),
                subscriptionService.getStatus()
            ]);

            setCategories(categoryData);
            setIsSubscribed(subscriptionData.isSubscribed);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const canCreateCategory =
        isSubscribed || categories.length < 3;

    if (loading) {
        return (
            <div className="flex justify-center items-center h-96">
                <p className="text-gray-500 text-lg">Loading categories...</p>
            </div>
        );
    }

    const handleDelete = async (id) => {
        try {
            await categoryService.deleteCategory(id);

            setCategories(prev =>
                prev.filter(category => category.id !== id)
            );
        } catch (err) {
            console.error(err);
        }
    }

    return (
        <>
            <PageTitle title="Categories" />
            <div className="p-8">

                <div className="flex justify-between items-center mb-8">

                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">
                            Categories
                        </h1>

                        <p className="text-gray-500 mt-1">
                            Organize your maintenance items into categories.
                        </p>

                        {!canCreateCategory && (
                            <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3">
                                <p className="text-sm text-amber-800">
                                    You've reached the free limit of <strong>3 categories</strong>.
                                    Upgrade to Premium to create unlimited categories.
                                </p>
                            </div>
                        )}
                    </div>

                    {canCreateCategory ? (
                        <Link
                            to="/categories/add"
                            className="bg-[#111827] hover:bg-[#1f2937] text-white px-5 py-2 rounded-lg transition"
                        >
                            + New Category
                        </Link>
                    ) : (
                        <button
                            disabled
                            className="bg-gray-300 text-gray-500 px-5 py-2 rounded-lg cursor-not-allowed"
                            title="Upgrade to Premium to create more categories"
                        >
                            + New Category
                        </button>
                    )}

                </div>

                {
                    categories.length === 0 ? (

                        <div className="bg-white rounded-xl shadow p-12 text-center">

                            <h2 className="text-xl font-semibold text-gray-700">
                                No Categories
                            </h2>

                            <p className="text-gray-500 mt-2">
                                Create your first category to start organizing maintenance items.
                            </p>

                        </div>

                    ) : (

                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

                            {
                                categories.map(category => (

                                    <div
                                        key={category.id}
                                        className="bg-white rounded-xl shadow hover:shadow-lg transition p-6"
                                    >

                                        <div className="flex justify-between items-start">

                                            <div>

                                                <h2 className="text-xl font-semibold text-gray-800">
                                                    {category.name}
                                                </h2>

                                                <p className="text-gray-500 mt-3">
                                                    {category.description || "No description provided."}
                                                </p>

                                            </div>

                                            <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm">
                                                #{category.id}
                                            </span>

                                        </div>

                                        <div className="mt-6 flex justify-end gap-3">

                                            <Link to={`/categories/edit/${category.id}`} className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 transition">
                                                Edit
                                            </Link>

                                            <button className="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white transition cursor-pointer" onClick={() => handleDelete(category.id)}>
                                                Delete
                                            </button>

                                        </div>

                                    </div>

                                ))
                            }

                        </div>

                    )
                }

            </div>
        </>
    );
};

export default Categories;