import { Link } from "react-router-dom";
import { HiOutlineBriefcase } from "react-icons/hi2";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div>
                    <div className="footer-brand">
                        <HiOutlineBriefcase size={20} />
                        HireFlow
                    </div>
                    <p className="footer-tagline">
                        Connecting talented professionals with their dream careers.
                    </p>
                </div>

                <div className="footer-links">
                    <div className="footer-col">
                        <h4>Platform</h4>
                        <Link to="/jobs">Browse Jobs</Link>
                        <Link to="/register">Post a Job</Link>
                        <Link to="/dashboard">Dashboard</Link>
                    </div>
                    <div className="footer-col">
                        <h4>Company</h4>
                        <Link to="/">About Us</Link>
                        <Link to="/">Contact</Link>
                        <Link to="/">Privacy Policy</Link>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                &copy; {new Date().getFullYear()} HireFlow. All rights reserved.
            </div>
        </footer>
    );
}
