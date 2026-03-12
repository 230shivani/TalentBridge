import User from "../models/User.js";
import Job from "../models/Job.js";
import Application from "../models/Application.js";

/* ================= GET ALL EMPLOYERS ================= */
export const getAllEmployers = async (req, res) => {
  try {
    const employers = await User.find({ role: "employer" })
      .select("-password")
      .sort({ createdAt: -1 });

    res.status(200).json(employers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= GET SINGLE EMPLOYER ================= */
export const getEmployerById = async (req, res) => {
  try {
    const employer = await User.findById(req.params.id)
      .select("-password");

    if (!employer || employer.role !== "employer") {
      return res.status(404).json({ message: "Employer not found" });
    }

    const jobsCount = await Job.countDocuments({ employer: employer._id });
    const applicationsCount = await Application.countDocuments({ employer: employer._id });

    res.status(200).json({
      employer,
      jobsCount,
      applicationsCount
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= TOGGLE STATUS ================= */
export const toggleEmployerStatus = async (req, res) => {
  try {
    const employer = await User.findById(req.params.id);

    if (!employer || employer.role !== "employer") {
      return res.status(404).json({ message: "Employer not found" });
    }

    employer.status = employer.status === "active" ? "blocked" : "active";
    await employer.save();

    res.status(200).json({
      message: `Employer ${employer.status}`,
      status: employer.status
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= DELETE EMPLOYER ================= */
export const deleteEmployer = async (req, res) => {
  try {
    const employer = await User.findById(req.params.id);

    if (!employer || employer.role !== "employer") {
      return res.status(404).json({ message: "Employer not found" });
    }

    await employer.deleteOne();

    res.status(200).json({ message: "Employer deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};