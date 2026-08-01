import { useEffect, useState } from "react";
import maintenanceService from "../api/maintenanceService";
import { Link } from "react-router-dom";
import { FiCheck } from "react-icons/fi";
import subscriptionService from "../api/subscriptionService";
import PageTitle from "../components/PageTitle";



const MaintenanceItems = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isSubscribed, setIsSubscribed] = useState(false);

    useEffect(() => {
        loadItems();
    }, []);

    const loadItems = async () => {
        try {
            const [itemsData, subscriptionData] = await Promise.all([
                maintenanceService.getItems(),
                subscriptionService.getStatus()
            ]);

            setItems(itemsData);
            setIsSubscribed(subscriptionData.isSubscribed);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };
    const canCreateItem =
        isSubscribed || items.length < 3;

    const getStatus = (item) => {

        if (!item.lastCompleted || !item.nextDue) {
            return {
                text: "Never Completed",
                color: "bg-blue-100 text-blue-700"
            };
        }

        const today = new Date();
        const due = new Date(item.nextDue);

        if (due < today) {
            return {
                text: "Overdue",
                color: "bg-red-100 text-red-700"
            };
        }

        const diff = (due - today) / (1000 * 60 * 60 * 24);

        if (diff <= 7) {
            return {
                text: "Due Soon",
                color: "bg-yellow-100 text-yellow-700"
            };
        }

        return {
            text: "Scheduled",
            color: "bg-green-100 text-green-700"
        };
    };

    if (loading)
        return (
            <div className="flex justify-center py-20">
                Loading...
            </div>
        );

    const handleDelete = async (id) => {
        try {
            await maintenanceService.deleteItem(id)
            setItems(prev =>
                prev.filter(item => item.id !== id)
            );
        } catch (error) {
            console.error(error)
        }
    }

    const handleComplete = async (id) => {
        try {
            await maintenanceService.completeItem(id);

            // Reload the updated item(s)
            await loadItems();

        } catch (error) {
            console.error(error);
        }
    };

    return (
        <>
            <PageTitle title="Maintenance Items" />
            <div className="p-8">

                <div className="flex justify-between items-center mb-8">

                    <div>
                        <h1 className="text-3xl font-bold">
                            Maintenance Items
                        </h1>

                        <p className="text-gray-500 mt-1">
                            Manage recurring maintenance tasks.
                        </p>

                        {
                            !canCreateItem && (
                                <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3">
                                    <p className="text-sm text-amber-800">
                                        You've reached the free limit of <strong>3 maintenance items</strong>.
                                        Upgrade to Premium to create unlimited maintenance items.
                                    </p>
                                </div>
                            )
                        }
                    </div>

                    {
                        canCreateItem ? (
                            <Link
                                to="/maintenance-items/add"
                                className="bg-[#111827] hover:bg-[#1f2937] text-white px-5 py-3 rounded-lg transition"
                            >
                                + New Item
                            </Link>
                        ) : (
                            <button
                                disabled
                                className="bg-gray-300 text-gray-500 px-5 py-3 rounded-lg cursor-not-allowed"
                                title="Upgrade to Premium to create more maintenance items."
                            >
                                + New Item
                            </button>
                        )
                    }

                </div>

                <div className="bg-white rounded-xl shadow">

                    <table className="min-w-full">

                        <thead className="bg-gray-50">

                            <tr className="text-left text-gray-600">

                                <th className="px-6 py-4">
                                    Title
                                </th>

                                <th className="px-6 py-4">
                                    Category
                                </th>

                                <th className="px-6 py-4">
                                    Frequency
                                </th>

                                <th className="px-6 py-4">
                                    Last Completed
                                </th>

                                <th className="px-6 py-4">
                                    Next Due
                                </th>

                                <th className="px-6 py-4">
                                    Status
                                </th>

                                <th className="px-6 py-4">
                                    Actions
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {
                                items.length === 0 && (

                                    <tr>

                                        <td
                                            colSpan="7"
                                            className="text-center py-12 text-gray-500"
                                        >
                                            No maintenance items found.
                                        </td>

                                    </tr>

                                )
                            }

                            {
                                items.map(item => {

                                    const status = getStatus(item);

                                    return (

                                        <tr
                                            key={item.id}
                                            className="border-t hover:bg-gray-50"
                                        >

                                            <td className="px-6 py-5 font-medium">
                                                {item.title}
                                            </td>

                                            <td className="px-6 py-5">
                                                {item.categoryName}
                                            </td>

                                            <td className="px-6 py-5">
                                                {item.frequencyDays} days
                                            </td>

                                            <td className="px-6 py-5">
                                                {item.lastCompleted
                                                    ? new Date(item.lastCompleted).toLocaleDateString()
                                                    : "-"}
                                            </td>

                                            <td className="px-6 py-5">
                                                {item.nextDue
                                                    ? new Date(item.nextDue).toLocaleDateString()
                                                    : "-"}
                                            </td>

                                            <td className="px-6 py-5">

                                                <span
                                                    className={`px-3 py-1 rounded-full text-sm font-medium ${status.color}`}
                                                >
                                                    {status.text}
                                                </span>

                                            </td>

                                            <td className="px-6 py-5">

                                                <div className="flex items-center gap-3">

                                                    <button
                                                        onClick={() => handleComplete(item.id)}
                                                        className="flex items-center gap-1 bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-md text-sm transition"
                                                    >
                                                        <FiCheck />
                                                    </button>

                                                    <Link to={`/maintenance-items/edit/${item.id}`} className="text-indigo-600 hover:text-indigo-800">
                                                        Edit
                                                    </Link>

                                                    <button
                                                        onClick={() => handleDelete(item.id)}
                                                        className="text-red-600 hover:text-red-800"
                                                    >
                                                        Delete
                                                    </button>

                                                </div>

                                            </td>

                                        </tr>

                                    );

                                })
                            }

                        </tbody>

                    </table>

                </div>

            </div>
        </>
    );
};

export default MaintenanceItems;