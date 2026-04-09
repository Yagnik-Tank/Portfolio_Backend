require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const aboutRoutes   = require("./routes/about");
const projectRoutes = require("./routes/projects");
const skillRoutes   = require("./routes/skills");
const contactRoutes = require("./routes/contact");

const app = express();

app.use(cors({ origin: "*" }));
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ Connected to MongoDB successfully!"))
  .catch((err) => { console.error("❌ MongoDB connection failed:", err.message); process.exit(1); });

app.use("/api/about",    aboutRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/skills",   skillRoutes);
app.use("/api/contact",  contactRoutes);

app.get("/", (req, res) => res.json({ message: "Yagnik Portfolio Backend running! 🚀" }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
