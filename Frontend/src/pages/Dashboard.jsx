import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";
import { HiOutlinePlusCircle } from "react-icons/hi2";

export default function Dashboard() {
    const { user, token } = useAuth();

    return (
        <div className="dashboard-page">
            <h1>Dashboard</h1>
            <p className="welcome-text">
                Welcome back, <strong>{user?.name}</strong>! You are logged in as{" "}
                <strong>{user?.role}</strong>.
            </p>

            {user?.role === "Recruiter" ? (
                <RecruiterDashboard token={token} userId={user?.id} />
            ) : (
                <ApplicantDashboard />
            )}
        </div>
    );
}

/* ─── Recruiter View ──────────────────────────────────────────────── */
function RecruiterDashboard({ token, userId }) {
    const [jobs, setJobs] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({
        title: "",
        company: "",
        description: "",
        salary: "",
    });
    const [loading, setLoading] = useState(false);

    // Fetch recruiter's jobs
    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            const res = await axios.get("/api/jobs");
            // Filter to only show this recruiter's jobs
            const myJobs = res.data.filter(
                (job) => job.postedBy?._id === userId || job.postedBy?.id === userId
            );
            setJobs(myJobs);
        } catch (err) {
            console.error("Failed to fetch jobs:", err);
        }
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await axios.post("/api/jobs", form, {
                headers: { Authorization: `Bearer ${token}` },
            });
            toast.success("Job posted successfully!");
            setForm({ title: "", company: "", description: "", salary: "" });
            setShowForm(false);
            fetchJobs();
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to post job.");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (jobId) => {
        if (!window.confirm("Are you sure you want to delete this job?")) return;
        try {
            await axios.delete(`/api/jobs/${jobId}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            toast.success("Job deleted.");
            fetchJobs();
        } catch (err) {
            toast.error("Failed to delete job.");
        }
    };

    return (
        <div className="recruiter-dashboard">
            {/* Header with toggle */}
            <div className="section-header">
                <h2>Your Job Postings</h2>
                <button
                    className="btn btn-primary"
                    onClick={() => setShowForm(!showForm)}
                >
                    <HiOutlinePlusCircle size={18} />
                    {showForm ? "Cancel" : "Post a Job"}
                </button>
            </div>

            {/* Post Job Form */}
            {showForm && (
                <form className="post-job-form" onSubmit={handleSubmit}>
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="job-title">Job Title</label>
                            <input
                                id="job-title"
                                type="text"
                                name="title"
                                placeholder="e.g. Frontend Developer"
                                value={form.title}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="job-company">Company</label>
                            <input
                                id="job-company"
                                type="text"
                                name="company"
                                placeholder="e.g. Google"
                                value={form.company}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="job-salary">Salary (optional)</label>
                        <input
                            id="job-salary"
                            type="text"
                            name="salary"
                            placeholder="e.g. $80,000 - $120,000"
                            value={form.salary}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="job-description">Description</label>
                        <textarea
                            id="job-description"
                            name="description"
                            rows="5"
                            placeholder="Describe the role, responsibilities, and requirements..."
                            value={form.description}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary btn-lg"
                        disabled={loading}
                    >
                        {loading ? "Posting..." : "Publish Job"}
                    </button>
                </form>
            )}

            {/* My Posted Jobs */}
            {jobs.length === 0 ? (
                <p className="center-text">
                    You haven't posted any jobs yet. Click "Post a Job" to get started!
                </p>
            ) : (
                <div className="my-jobs-list">
                    {jobs.map((job) => (
                        <div className="my-job-card" key={job._id}>
                            <div>
                                <h3>{job.title}</h3>
                                <p>
                                    {job.company}
                                    {job.salary && job.salary !== "Not disclosed"
                                        ? ` · ${job.salary}`
                                        : ""}
                                </p>
                            </div>
                            <div className="action-buttons">
                                <Link
                                    to={`/jobs/${job._id}`}
                                    className="btn btn-outline btn-sm"
                                >
                                    View
                                </Link>
                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => handleDelete(job._id)}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

/* ─── Applicant View ──────────────────────────────────────────────── */
function ApplicantDashboard() {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const res = await axios.get("/api/jobs");
                setJobs(res.data);
            } catch (err) {
                console.error("Failed to fetch jobs:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchJobs();
    }, []);

    if (loading) {
        return <div className="loading-screen">Loading jobs...</div>;
    }

    return (
        <div className="applicant-dashboard">
            <h2>Available Jobs</h2>

            {jobs.length === 0 ? (
                <p className="center-text">
                    No jobs available yet. Check back soon or{" "}
                    <Link to="/jobs">browse jobs</Link>.
                </p>
            ) : (
                <div className="job-grid">
                    {jobs.map((job) => (
                        <Link to={`/jobs/${job._id}`} className="job-card" key={job._id}>
                            <div className="job-card-header">
                                <div>
                                    <h3>{job.title}</h3>
                                    <p className="company">{job.company}</p>
                                </div>
                            </div>
                            {job.salary && job.salary !== "Not disclosed" && (
                                <p className="salary">{job.salary}</p>
                            )}
                            <p
                                style={{
                                    color: "var(--text-muted)",
                                    fontSize: "0.88rem",
                                    marginTop: "0.4rem",
                                }}
                            >
                                {job.description.length > 120
                                    ? job.description.substring(0, 120) + "..."
                                    : job.description}
                            </p>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
