
import {
    Bell,
    Search,
    UserRound,
    ArrowLeft,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import "./TopNavbar.css";

function TopNavbar({ title }) {
    const { user } = useAuth();
    const navigate = useNavigate();

    const handleBack = () => {
        if (window.history.length > 1) {
            navigate(-1);
        } else {
            navigate("/");
        }
    };

    return (
        <header className="top-navbar">
            <div className="top-navbar-left">
                <button
                    type="button"
                    className="top-navbar-back"
                    onClick={handleBack}
                    aria-label="Go back"
                    title="Go back"
                >
                    <ArrowLeft size={19} />
                </button>

                <div className="top-navbar-title">
                    <h2>{title}</h2>
                    <p>Welcome back, {user?.name || "Student"}</p>
                </div>
            </div>

            <div className="top-navbar-actions">
                {/* <button
                    type="button"
                    className="top-navbar-icon"
                    aria-label="Search"
                    title="Search"
                >
                    <Search size={19} />
                </button> */}

                {/* <button
                    type="button"
                    className="top-navbar-icon"
                    aria-label="Notifications"
                    title="Notifications"
                >
                    <Bell size={19} />
                </button> */}

                <button
                    type="button"
                    className="top-navbar-profile"
                    onClick={() => navigate("/profile")}
                    aria-label="Open profile settings"
                    title="Profile settings"
                >
                    <span className="top-navbar-avatar">
                        {(user?.name || "S").charAt(0).toUpperCase()}
                    </span>

                    <span className="top-navbar-user-name">
                        {user?.name || "Student"}
                    </span>

                    <UserRound size={16} />
                </button>
            </div>
        </header>
    );
}

export default TopNavbar;
