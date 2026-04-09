const express = require("express");
const router = express.Router();
const About = require("../models/About");

const DEFAULT_ABOUT = {
  name: "Yagnik Tank",
  title: "B.Tech Computer Engineering Student",
  tagline: "A passionate developer 🚀",
  bio: "I am currently pursuing my B.Tech in Computer Engineering from Marwadi University, Rajkot. Through the Advanced Web Technology course, I have built hands-on experience in full-stack development using React, Node.js, TypeScript, and Next.js.\n\nI enjoy turning ideas into real applications and am always eager to learn new technologies. I am open to internship opportunities and collaborative projects.",
  email: "tankyagnik12@gmail.com",
  location: "Rajkot, Gujarat, India",
  university: "Marwadi University",
  year: "2nd Year",
  degree: "B.Tech Computer Engineering",
  github: "https://github.com/Yagnik-Tank",
  linkedin: "https://www.linkedin.com/in/yagnik-tank2111/",
  connectText: "I am open to internship opportunities, collaborations, and freelance projects. Feel free to reach out!",
};

// GET /api/about
router.get("/", async (req, res) => {
  try {
    let about = await About.findOne();
    if (!about) {
      about = await About.create(DEFAULT_ABOUT);
    }
    res.json({ success: true, data: about });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// PUT /api/about
router.put("/", async (req, res) => {
  try {
    const about = await About.findOneAndUpdate({}, req.body, { new: true, upsert: true });
    res.json({ success: true, data: about, message: "About updated!" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
