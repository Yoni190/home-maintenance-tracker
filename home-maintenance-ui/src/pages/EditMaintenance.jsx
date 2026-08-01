import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import maintenanceService from "../api/maintenanceService";
import categoryService from "../api/categoryService";
import PageTitle from "../components/PageTitle";


const EditMaintenance = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [categories, setCategories] = useState([]);

    const [form, setForm] = useState({
        title: "",
        description: "",
        frequencyDays: "",
        categoryId: ""
    });

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [item, categories] = await Promise.all([
                maintenanceService.getItem(id),
                categoryService.getCategories()
            ]);

            setCategories(categories);

            setForm({
                title: item.title,
                description: item.description ?? "",
                frequencyDays: item.frequencyDays,
                categoryId: item.categoryId
            });
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === "frequencyDays" && !/^\d*$/.test(value)) {
            return;
        }

        setForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);

            await maintenanceService.updateItem(id, {
                ...form,
                frequencyDays: Number(form.frequencyDays),
                categoryId: Number(form.categoryId)
            });

            navigate("/maintenance-items");
        } catch (err) {
            console.error(err);
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center py-20">
                Loading...
            </div>
        );
    }

    return (
        <>
            <PageTitle title="Edit Maintenance Item" />
            <div className="max-w-3xl mx-auto p-8">

                <div className="mb-8">

                    <h1 className="text-3xl font-bold text-gray-800">
                        Edit Maintenance Item
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Update the maintenance item information.
                    </p>

                </div>

                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-6"
                    >

                        <div>

                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Title
                            </label>

                            <input
                                type="text"
                                name="title"
                                value={form.title}
                                onChange={handleChange}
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
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />

                        </div>

                        <div>

                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Frequency (Days)
                            </label>

                            <input
                                type="text"
                                name="frequencyDays"
                                value={form.frequencyDays}
                                onChange={handleChange}
                                required
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />

                        </div>

                        <div>

                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Category
                            </label>

                            <select
                                name="categoryId"
                                value={form.categoryId}
                                onChange={handleChange}
                                required
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            >
                                <option value="">
                                    Select Category
                                </option>

                                {
                                    categories.map(category => (
                                        <option
                                            key={category.id}
                                            value={category.id}
                                        >
                                            {category.name}
                                        </option>
                                    ))
                                }

                            </select>

                        </div>

                        <div className="flex justify-end gap-4 pt-4">

                            <button
                                type="button"
                                onClick={() => navigate("/maintenance-items")}
                                className="px-6 py-3 rounded-lg border border-gray-300 hover:bg-gray-100 transition"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={saving}
                                className="px-6 py-3 rounded-lg bg-[#111827] hover:bg-[#1f2937] text-white transition disabled:opacity-50"
                            >
                                {saving ? "Saving..." : "Save Changes"}
                            </button>

                        </div>

                    </form>

                </div>

            </div>
        </>
    );
};

export default EditMaintenance;