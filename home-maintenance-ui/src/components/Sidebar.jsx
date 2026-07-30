import {
    FiHome,
    FiGrid,
    FiTool,
    FiSettings,
    FiLogOut,
    FiCreditCard
} from "react-icons/fi";


import { NavLink, useNavigate } from "react-router-dom";

import "./Sidebar.css";
import { useAuth } from "../context/AuthContext";


const Sidebar = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <aside className="sidebar">

            <div className="logo">
                <h2>HOMECARE</h2>
                <p>Maintenance Tracker</p>
            </div>

            <nav>

                <NavLink to="/" end>
                    <FiHome />
                    <span>Dashboard</span>
                </NavLink>

                <NavLink to="/categories">
                    <FiGrid />
                    <span>Categories</span>
                </NavLink>

                <NavLink to="/maintenance-items">
                    <FiTool />
                    <span>Maintenance</span>
                </NavLink>

                <NavLink to="/settings">
                    <FiSettings />
                    <span>Settings</span>
                </NavLink>

                <NavLink to="/subscribe">
                    <FiCreditCard />
                    <span>Subscription</span>
                </NavLink>

            </nav>

            <button className="logout" onClick={handleLogout}>
                <FiLogOut />
                Logout
            </button>

        </aside>
    );
};

export default Sidebar;