import { FiSettings, FiClock } from "react-icons/fi";
import PageTitle from "../components/PageTitle";


const Settings = () => {
    return (
        <>
            <PageTitle title="Settings" />
            <div className="flex items-center justify-center min-h-[80vh] p-8">

                <div className="max-w-lg w-full p-10 text-center">

                    <div className="mx-auto flex items-center justify-center w-20 h-20 rounded-full bg-gray-100 mb-6">

                        <FiSettings className="text-4xl text-[#111827] animate-spin [animation-duration:8s]" />

                    </div>

                    <h1 className="text-3xl font-bold text-gray-800 mb-3">
                        Settings
                    </h1>

                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-100 text-yellow-800 font-medium mb-6">

                        <FiClock />
                        Under Development

                    </span>

                    <p className="text-gray-600 leading-7">
                        We're working on bringing powerful customization options to
                        your Home Maintenance Tracker.
                    </p>

                    <div className="mt-8 bg-gray-50 rounded-xl p-6 text-left">

                        <h2 className="font-semibold text-gray-800 mb-4">
                            Planned Features
                        </h2>

                        <ul className="space-y-3 text-gray-600">

                            <li>✅ Profile Management</li>

                            <li>🔔 Maintenance Reminder Notifications</li>

                            <li>🌙 Dark Mode</li>

                            <li>📅 Default Reminder Preferences</li>

                            <li>🔒 Security & Password Settings</li>

                        </ul>

                    </div>

                    <p className="mt-8 text-sm text-gray-400">
                        More features will be available in a future update.
                    </p>

                </div>

            </div>
        </>
    );
};

export default Settings;