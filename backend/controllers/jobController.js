import Job from "../models/Job.js";

/* ================= CREATE JOB (EMPLOYER) ================= */
export const createJob = async (req, res) => {
  try {
    const { title, description, location, salary } = req.body;

    const job = await Job.create({
      title,
      description,
      location,
      salary,
      employer: req.user.id
    });

    res.status(201).json(job);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/* ================= GET ALL JOBS (PUBLIC) ================= */
export const getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ status: "active" })
      .populate("employer", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(jobs);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/* ================= GET SINGLE JOB ================= */
export const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate("employer", "name email");

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    res.status(200).json(job);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/* ================= DELETE JOB (ADMIN) ================= */
export const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    await job.deleteOne();

    res.status(200).json({ message: "Job deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};