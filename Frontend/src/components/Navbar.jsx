import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { HiOutlineBriefcase } from "react-icons/hi2";

export default function Navbar() {
    const { user, isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <nav className="navbar">
            <Link to="/" className="navbar-brand">
                <HiOutlineBriefcase size={24} />
                HireFlow
            </Link>

            <div className="navbar-links">
                <Link to="/">Home</Link>
                <Link to="/jobs">Jobs</Link>

                {isAuthenticated ? (
                    <>
                        <Link to="/dashboard">Dashboard</Link>
                        <span className="user-badge">{user.name}</span>
                        <button className="btn btn-outline btn-sm" onClick={handleLogout}>
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="btn btn-outline btn-sm">
                            Login
                        </Link>
                        <Link to="/register" className="btn btn-primary btn-sm">
                            Register
                        </Link>
                    </>
                )}
            </div>
        </nav>
    );
}
