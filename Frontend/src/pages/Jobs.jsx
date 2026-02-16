import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { HiOutlineMagnifyingGlass, HiOutlineMapPin } from "react-icons/hi2";

export default function Jobs() {
    const [jobs, setJobs] = useState([]);
    const [search, setSearch] = useState("");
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

    const filtered = jobs.filter(
        (job) =>
            job.title.toLowerCase().includes(search.toLowerCase()) ||
            job.company.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) {
        return <div className="loading-screen">Loading jobs...</div>;
    }

    return (
        <div className="jobs-page">
            <h1>Explore Opportunities</h1>

            <div className="search-bar">
                <div className="search-input">
                    <HiOutlineMagnifyingGlass size={18} />
                    <input
                        type="text"
                        placeholder="Search by title or company..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>

            {filtered.length === 0 ? (
                <p className="center-text">
                    {search ? "No matching jobs found." : "No jobs posted yet. Check back soon!"}
                </p>
            ) : (
                <div className="job-grid">
                    {filtered.map((job) => (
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
                            {job.postedBy && (
                                <p
                                    className="posted-by"
                                    style={{ marginTop: "0.8rem" }}
                                >
                                    Posted by <strong>{job.postedBy.name}</strong>
                                </p>
                            )}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
