import { FiSearch, FiBell } from "react-icons/fi";
import "./Navbar.css";
import { useAuth } from "../context/AuthContext";



const Navbar = () => {
    const { user } = useAuth()
    console.log(user)
    return (
        <header className="navbar">

            <h2>Welcome Back 👋 {user?.given_name}</h2>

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