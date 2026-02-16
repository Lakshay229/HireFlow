import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { HiOutlineArrowLeft, HiOutlineBuildingOffice2, HiOutlineCurrencyDollar } from "react-icons/hi2";

export default function JobDetail() {
    const { id } = useParams();
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const res = await axios.get(`/api/jobs/${id}`);
                setJob(res.data);
            } catch (err) {
                console.error("Failed to fetch job:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchJob();
    }, [id]);

    if (loading) {
        return <div className="loading-screen">Loading job details...</div>;
    }

    if (!job) {
        return (
            <div className="center-text">
                <p>Job not found.</p>
                <Link to="/jobs" className="btn btn-outline" style={{ marginTop: "1rem" }}>
                    Back to Jobs
                </Link>
            </div>
        );
    }

    return (
        <div className="job-detail-page">
            <Link to="/jobs" className="btn btn-outline btn-sm" style={{ marginBottom: "1.5rem" }}>
                <HiOutlineArrowLeft size={16} />
                Back to Jobs
            </Link>

            <div className="job-detail-card">
                <div className="job-detail-header">
                    <h1>{job.title}</h1>
                </div>

                <div className="job-meta">
                    <span>
                        <HiOutlineBuildingOffice2 />
                        {job.company}
                    </span>
                    {job.salary && job.salary !== "Not disclosed" && (
                        <span>
                            <HiOutlineCurrencyDollar />
                            {job.salary}
                        </span>
                    )}
                </div>

                <div className="job-description">
                    <h3>Description</h3>
                    <p>{job.description}</p>
                </div>

                {job.postedBy && (
                    <p className="posted-by">
                        Posted by <strong>{job.postedBy.name}</strong>
                    </p>
                )}
            </div>
        </div>
    );
}
