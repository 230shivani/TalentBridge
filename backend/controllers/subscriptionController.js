import Subscription from "../models/Subscription.js";

/* ================= CREATE / UPDATE SUBSCRIPTION ================= */
export const createSubscription = async (req, res) => {
  try {
    const { userId, role, plan } = req.body;

    // 🔥 Validation
    if (!userId || !role || !plan) {
      return res.status(400).json({
        message: "userId, role and plan are required"
      });
    }

    let limit = 0;

    // Plan logic
    if (role === "jobseeker") {
      if (plan === "free") limit = 3;
      if (plan === "basic") limit = 20;
      if (plan === "pro") limit = 9999;
    }

    if (role === "employer") {
      if (plan === "free") limit = 1;
      if (plan === "basic") limit = 5;
      if (plan === "pro") limit = 9999;
    }

    // 🔥 Plan safety
    if (limit === 0) {
      return res.status(400).json({
        message: "Invalid plan selected"
      });
    }

    const expiryDate = new Date();
    expiryDate.setMonth(expiryDate.getMonth() + 1);

    const subscription = await Subscription.findOneAndUpdate(
      { user: userId },
      {
        user: userId,          // 🔥 IMPORTANT (missing before)
        role,
        plan,
        limit,
        expiryDate,
        status: "active",
      },
      { upsert: true, new: true }
    );

    res.status(200).json(subscription);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/* ================= GET ALL SUBSCRIPTIONS ================= */
export const getAllSubscriptions = async (req, res) => {
  try {

    // 🔥 Auto expire check
    await Subscription.updateMany(
      { expiryDate: { $lt: new Date() } },
      { status: "expired" }
    );

    const subs = await Subscription.find()
      .populate("user", "name email role");

    res.status(200).json(subs);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}; 