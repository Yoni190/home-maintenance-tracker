import { FiSearch, FiBell } from "react-icons/fi";
import "./Navbar.css";

const Navbar = () => {
    return (
        <header className="navbar">

            <h2>Welcome Back 👋</h2>

            <div className="navbar-right">

                <FiBell className="icon"/>

                <img
                    className="avatar"
                    src="https://i.pravatar.cc/100"
                    alt=""
                />

            </div>

        </header>
    );
};

export default Navbar;