import mongoose from "mongoose";

const siteSettingsSchema = new mongoose.Schema({
  siteName: { type: String, default: "SoftMech Job Portal" },
  supportEmail: String,
  supportPhone: String,
  logo: String,
  footerText: String,
  maintenanceMode: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model("SiteSettings", siteSettingsSchema);