import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import maintenanceService from "../api/maintenanceService";
import categoryService from "../api/categoryService";
import PageTitle from "../components/PageTitle";

const AddMaintenanceItem = () => {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        title: "",
        description: "",
        frequencyDays: "",
        categoryId: ""
    });

    const [loading, setLoading] = useState(false);
    const [categories, setCategories] = useState([]);
    
    useEffect(() => {
        loadCategories();
    }, []);

    const loadCategories = async () => {
        try {
            const data = await categoryService.getCategories();
            setCategories(data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm(prev => ({
            ...prev,
            [name]:
                name === "categoryId" || name === "frequencyInDays"
                    ? Number(value)
                    : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            await maintenanceService.createItem(form);

            navigate("/maintenance-items");
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };


  return (
    <>
        <PageTitle title="Add Maintenance Item" />
        <div className="max-w-3xl mx-auto p-8">

                <div className="mb-8">

                    <h1 className="text-3xl font-bold text-gray-800">
                        Add Maintenance Item
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Create a new maintenance items.
                    </p>

                </div>

                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-6"
                    >

                        <div>

                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Item Title
                            </label>

                            <input
                                type="text"
                                name="title"
                                value={form.title}
                                onChange={handleChange}
                                placeholder="e.g. Replace AC filter"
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
                                placeholder="Describe what needs to be done..."
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />

                        </div>

                        <div>

                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Frequency (in days)
                            </label>

                            <input
                                type="number"
                                name="frequencyDays"
                                value={form.frequencyDays}
                                onChange={handleChange}
                                placeholder="e.g. 10, 30, etc..."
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
                                    Select a category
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
                                disabled={loading}
                                className="px-6 py-3 rounded-lg bg-[#111827] hover:bg-[#1f2937] text-white transition disabled:bg-indigo-300"
                            >
                                {loading ? "Creating..." : "Create Item"}
                            </button>

                        </div>

                    </form>

                </div>

        </div>
    </>
  )
}

export default AddMaintenanceItem