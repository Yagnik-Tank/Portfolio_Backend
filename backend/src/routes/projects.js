const express = require("express");
const router = express.Router();
const Project = require("../models/Project");

const DEFAULT_PROJECTS = [
  {
    title: "To-Do Manager App",
    description: "A multi-component React interface for managing daily tasks with add, delete, and complete features using props and state.",
    techStack: ["React", "TypeScript", "CSS"],
    githubLink: "https://github.com/Yagnik-Tank",
    liveLink: "",
    order: 1,
  },
  {
    title: "Weather Dashboard",
    description: "Data-fetching module that shows live weather using async/await and Promises with a responsive UI.",
    techStack: ["React", "Async/Await", "Weather API"],
    githubLink: "https://github.com/Yagnik-Tank",
    liveLink: "",
    order: 2,
  },
  {
    title: "Student Management API",
    description: "Node.js + Express backend with full CRUD operations and RESTful endpoints for managing student records.",
    techStack: ["Node.js", "Express", "MongoDB", "Postman"],
    githubLink: "https://github.com/Yagnik-Tank",
    liveLink: "",
    order: 3,
  },
  {
    title: "Secure Auth System",
    description: "JWT-based login and authorization system with password hashing using bcrypt and middleware-protected routes.",
    techStack: ["Node.js", "JWT", "bcrypt", "Express"],
    githubLink: "https://github.com/Yagnik-Tank",
    liveLink: "",
    order: 4,
  },
  {
    title: "Live Chat App",
    description: "Real-time chat application enabling instant messaging between multiple users using Socket.io.",
    techStack: ["Socket.io", "Node.js", "React"],
    githubLink: "https://github.com/Yagnik-Tank",
    liveLink: "",
    order: 5,
  },
  {
    title: "Product Catalog",
    description: "Multi-page React app with routing, Context API state management, and shopping cart functionality.",
    techStack: ["React", "React Router", "Context API"],
    githubLink: "https://github.com/Yagnik-Tank",
    liveLink: "",
    order: 6,
  },
];

// GET /api/projects
router.get("/", async (req, res) => {
  try {
    let projects = await Project.find().sort({ order: 1, createdAt: 1 });
    if (projects.length === 0) {
      await Project.insertMany(DEFAULT_PROJECTS);
      projects = await Project.find().sort({ order: 1 });
    }
    res.json({ success: true, data: projects });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST /api/projects
router.post("/", async (req, res) => {
  try {
    const project = await Project.create(req.body);
    res.status(201).json({ success: true, data: project, message: "Project added!" });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// PUT /api/projects/:id
router.put("/:id", async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!project) return res.status(404).json({ success: false, message: "Project not found" });
    res.json({ success: true, data: project, message: "Project updated!" });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// DELETE /api/projects/:id
router.delete("/:id", async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Project deleted!" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
