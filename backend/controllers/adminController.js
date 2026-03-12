import Admin from "../models/Admin.js";
import User from "../models/User.js";
import Job from "../models/Job.js";
import Application from "../models/Application.js";
import Subscription from "../models/Subscription.js"; 
import SiteSettings from "../models/SiteSettings.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

/* ================= REGISTER ADMIN ================= */
export const registerAdmin = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingAdmin = await Admin.findOne({ email });
    if (existingAdmin) {
      return res.status(400).json({ message: "Admin already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await Admin.create({
      name,
      email,
      password: hashedPassword,
    });

    res.status(201).json({ message: "Admin created successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= LOGIN ADMIN ================= */
export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: admin._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= DASHBOARD STATS ================= */
export const getDashboardStats = async (req, res) => {
  try {

    // Users
    const users = await User.find({ role: "jobseeker" }).select("-password");

    // Employers
    const employers = await User.find({ role: "employer" }).select("-password");

    // Jobs
    const jobs = await Job.find();

    // Applications (with populated user + job)
    const applications = await Application.find()
      .populate("user", "name email")
      .populate("job", "title location");

    // 🔥 ADD SUBSCRIPTIONS
    const subscriptions = await Subscription.find()
      .populate("user", "name email role");

    // 🔥 ADD TOTAL COUNTS (extra useful for stats cards)
    const stats = {
      totalUsers: users.length,
      totalEmployers: employers.length,
      totalJobs: jobs.length,
      totalApplications: applications.length,
      totalSubscriptions: subscriptions.length,
    };

    res.json({
      users,
      employers,
      jobs,
      applications,
      subscriptions,  // 🔥 NEW
      stats           // 🔥 NEW (optional but useful)
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const getSiteSettings = async (req, res) => {
  try {
    let settings = await SiteSettings.findOne();

    if (!settings) {
      settings = await SiteSettings.create({});
    }

    res.json(settings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const updateSiteSettings = async (req, res) => {
  try {
    const updated = await SiteSettings.findOneAndUpdate(
      {},
      req.body,
      { new: true, upsert: true }
    );

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const updateAdminProfile = async (req, res) => {
  try {
    const { name, email } = req.body;

    const updated = await Admin.findByIdAndUpdate(
      req.user.id,
      { name, email },
      { new: true }
    );

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const changeAdminPassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;

    const admin = await Admin.findById(req.user.id);

    const isMatch = await bcrypt.compare(oldPassword, admin.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Old password incorrect" });
    }

    const hashed = await bcrypt.hash(newPassword, 10);
    admin.password = hashed;
    await admin.save();

    res.json({ message: "Password updated successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};