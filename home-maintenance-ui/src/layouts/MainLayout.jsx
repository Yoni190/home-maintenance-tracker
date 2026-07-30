import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import "./MainLayout.css";

const MainLayout = () => {
    return (
        <div className="layout">

            <Sidebar />

            <div className="main">

                <Navbar />

                <main className="content">
                    <Outlet />
                </main>

            </div>

        </div>
    );
};

export default MainLayout;