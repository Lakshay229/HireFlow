import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
    HiOutlineBriefcase,
    HiOutlineUserGroup,
    HiOutlineSparkles,
    HiOutlineShieldCheck,
} from "react-icons/hi2";

export default function Home() {
    const { isAuthenticated } = useAuth();

    return (
        <div className="home-page">
            {/* ── Hero ─────────────────────────────────── */}
            <section className="hero">
                <div className="hero-content">
                    <h1>
                        Find Your <span className="highlight">Dream Career</span>
                        <br />
                        With HireFlow
                    </h1>
                    <p>
                        Connect with top companies and discover opportunities that match
                        your skills. Whether you're hiring or job hunting, HireFlow makes
                        recruitment seamless.
                    </p>
                    <div className="hero-buttons">
                        <Link to="/jobs" className="btn btn-primary btn-lg">
                            <HiOutlineBriefcase size={20} />
                            Browse Jobs
                        </Link>
                        {!isAuthenticated && (
                            <Link to="/register" className="btn btn-outline btn-lg">
                                Get Started
                            </Link>
                        )}
                    </div>
                </div>
            </section>

            {/* ── Stats ────────────────────────────────── */}
            <section className="stats-section">
                <div className="stat animate-fade-in-up">
                    <h3>500+</h3>
                    <p>Active Jobs</p>
                </div>
                <div className="stat animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
                    <h3>1,200+</h3>
                    <p>Companies</p>
                </div>
                <div className="stat animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                    <h3>10K+</h3>
                    <p>Candidates</p>
                </div>
            </section>

            {/* ── Features ─────────────────────────────── */}
            <section className="features">
                <h2>Why Choose HireFlow?</h2>
                <div className="features-grid">
                    <div className="feature-card animate-fade-in-up">
                        <HiOutlineBriefcase size={40} />
                        <h3>Smart Job Matching</h3>
                        <p>
                            Post or discover jobs with ease. Our platform connects the right
                            talent with the right opportunities.
                        </p>
                    </div>
                    <div
                        className="feature-card animate-fade-in-up"
                        style={{ animationDelay: "0.1s" }}
                    >
                        <HiOutlineUserGroup size={40} />
                        <h3>Recruiter Dashboard</h3>
                        <p>
                            Manage job postings, track applicants, and streamline your hiring
                            workflow all in one place.
                        </p>
                    </div>
                    <div
                        className="feature-card animate-fade-in-up"
                        style={{ animationDelay: "0.2s" }}
                    >
                        <HiOutlineSparkles size={40} />
                        <h3>Beautiful Experience</h3>
                        <p>
                            A modern, premium interface designed to make job hunting and
                            recruiting a pleasure, not a chore.
                        </p>
                    </div>
                    <div
                        className="feature-card animate-fade-in-up"
                        style={{ animationDelay: "0.3s" }}
                    >
                        <HiOutlineShieldCheck size={40} />
                        <h3>Secure & Reliable</h3>
                        <p>
                            Your data is protected with industry-standard encryption and
                            authentication protocols.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
