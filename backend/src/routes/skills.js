const express = require("express");
const router = express.Router();
const Skill = require("../models/Skill");

const DEFAULT_SKILLS = [
  { name: "React.js",         category: "frontend", order: 1 },
  { name: "TypeScript",       category: "frontend", order: 2 },
  { name: "Next.js",          category: "frontend", order: 3 },
  { name: "HTML & CSS",       category: "frontend", order: 4 },
  { name: "Tailwind CSS",     category: "frontend", order: 5 },
  { name: "JavaScript ES6+",  category: "frontend", order: 6 },
  { name: "Node.js",          category: "backend",  order: 1 },
  { name: "Express.js",       category: "backend",  order: 2 },
  { name: "MongoDB",          category: "backend",  order: 3 },
  { name: "REST APIs",        category: "backend",  order: 4 },
  { name: "JWT Auth",         category: "backend",  order: 5 },
  { name: "Socket.io",        category: "backend",  order: 6 },
  { name: "Git & GitHub",     category: "tools",    order: 1 },
  { name: "Postman",          category: "tools",    order: 2 },
  { name: "VS Code",          category: "tools",    order: 3 },
  { name: "Vercel",           category: "tools",    order: 4 },
];

// GET /api/skills
router.get("/", async (req, res) => {
  try {
    let skills = await Skill.find().sort({ category: 1, order: 1 });
    if (skills.length === 0) {
      await Skill.insertMany(DEFAULT_SKILLS);
      skills = await Skill.find().sort({ category: 1, order: 1 });
    }
    res.json({ success: true, data: skills });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST /api/skills
router.post("/", async (req, res) => {
  try {
    const skill = await Skill.create(req.body);
    res.status(201).json({ success: true, data: skill, message: "Skill added!" });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// PUT /api/skills/:id
router.put("/:id", async (req, res) => {
  try {
    const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!skill) return res.status(404).json({ success: false, message: "Skill not found" });
    res.json({ success: true, data: skill, message: "Skill updated!" });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// DELETE /api/skills/:id
router.delete("/:id", async (req, res) => {
  try {
    await Skill.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Skill deleted!" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
