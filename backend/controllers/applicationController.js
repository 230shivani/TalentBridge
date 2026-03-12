import Application from "../models/Application.js";

/* ================= APPLY JOB ================= */
export const applyJob = async (req, res) => {
  try {
    const { jobId } = req.body;

    if (!jobId) {
      return res.status(400).json({ message: "Job ID required" });
    }

    const existing = await Application.findOne({
      job: jobId,
      user: req.user.id
    });

    if (existing) {
      return res.status(400).json({ message: "Already applied" });
    }

    const application = await Application.create({
      job: jobId,
      user: req.user.id
    });

    res.status(201).json(application);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/* ================= GET MY APPLICATIONS ================= */
export const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ user: req.user.id })
      .populate("job");

    res.json(applications);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/* ================= GET ALL APPLICATIONS (ADMIN) ================= */
export const getAllApplications = async (req, res) => {
  try {
    const applications = await Application.find()
      .populate("job")
      .populate("user", "-password");

    res.json(applications);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};