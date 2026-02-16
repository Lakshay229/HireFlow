import { Router } from "express";
import Job from "../models/Job.js";
import { verifyToken } from "../middleware/auth.js";

const router = Router();

// ─── GET /api/jobs ───────────────────────────────────────────────────
// Fetch all jobs (public)
router.get("/", async (_req, res) => {
    try {
        const jobs = await Job.find()
            .populate("postedBy", "name email")
            .sort({ createdAt: -1 });
        res.json(jobs);
    } catch (err) {
        console.error("Fetch jobs error:", err);
        res.status(500).json({ message: "Failed to fetch jobs." });
    }
});

// ─── GET /api/jobs/:id ───────────────────────────────────────────────
// Fetch single job by ID (public)
router.get("/:id", async (req, res) => {
    try {
        const job = await Job.findById(req.params.id).populate("postedBy", "name email");
        if (!job) {
            return res.status(404).json({ message: "Job not found." });
        }
        res.json(job);
    } catch (err) {
        console.error("Fetch job error:", err);
        res.status(500).json({ message: "Failed to fetch job." });
    }
});

// ─── POST /api/jobs ──────────────────────────────────────────────────
// Create a new job (protected – requires auth)
router.post("/", verifyToken, async (req, res) => {
    try {
        const { title, company, description, salary } = req.body;

        if (!title || !company || !description) {
            return res.status(400).json({ message: "Title, company, and description are required." });
        }

        const job = await Job.create({
            title,
            company,
            description,
            salary: salary || "Not disclosed",
            postedBy: req.user.id,
        });

        // Populate poster info before returning
        await job.populate("postedBy", "name email");

        res.status(201).json({ message: "Job posted successfully!", job });
    } catch (err) {
        console.error("Create job error:", err);
        res.status(500).json({ message: "Failed to create job." });
    }
});

// ─── DELETE /api/jobs/:id ────────────────────────────────────────────
// Delete a job (protected – only the poster can delete)
router.delete("/:id", verifyToken, async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);
        if (!job) {
            return res.status(404).json({ message: "Job not found." });
        }

        if (job.postedBy.toString() !== req.user.id) {
            return res.status(403).json({ message: "Not authorized to delete this job." });
        }

        await Job.findByIdAndDelete(req.params.id);
        res.json({ message: "Job deleted successfully." });
    } catch (err) {
        console.error("Delete job error:", err);
        res.status(500).json({ message: "Failed to delete job." });
    }
});

export default router;
