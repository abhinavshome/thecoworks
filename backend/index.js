import dotenv from "dotenv";
dotenv.config(); // load .env

import express from "express";
import cors from "cors"; // ✅ Add this
import connectDB from "./config/db.js";
import adminRoutes from "./modules/admin/routes/admin.routes.js";
import categoryRoutes from "./modules/admin/routes/category.routes.js";
import careerRoutes from "./modules/admin/routes/career.routes.js";
import tagRoutes from "./modules/admin/routes/tag.routes.js";
import blogRoutes from "./modules/admin/routes/blog.routes.js";
import contactRoutes from "./modules/user/routes/contact.routes.js";
import applicantRoutes from "./modules/user/routes/applicant.routes.js";
import backlinkRoutes from "./modules/admin/routes/backlink.routes.js";
import landmarkRoutes from "./modules/admin/routes/landmark.routes.js";
import listingRoutes from "./modules/admin/routes/listing.routes.js";
import userRoutes from "./modules/admin/routes/user.routes.js";
import requesteduserRoutes from "./modules/user/routes/requesteduser.routes.js";
import leadRoutes from "./modules/user/routes/lead.routes.js";

const app = express();
connectDB(); // connect to MongoDB

// ✅ CORS setup
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://localhost:3001",
      "https://admin.thecoworks.com",
      "https://thecoworks.com",
      "https://www.thecoworks.com",
    ], // ✅ array
    credentials: true, // only needed if you use cookies / Authorization headers
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({ message: "Server is running" });
});

app.use("/api/v1/", adminRoutes);
app.use("/api/v1/", categoryRoutes);
app.use("/api/v1/", careerRoutes);
app.use("/api/v1/", tagRoutes);
app.use("/api/v1/", blogRoutes);
app.use("/api/v1/", contactRoutes);
app.use("/api/v1/", applicantRoutes);
app.use("/api/v1/", backlinkRoutes);
app.use("/api/v1/", landmarkRoutes);
app.use("/api/v1/", listingRoutes);
app.use("/api/v1/", userRoutes);
app.use("/api/v1/", requesteduserRoutes);
app.use("/api/v1/", leadRoutes);

const PORT = process.env.PORT || 5022;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
