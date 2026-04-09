const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
  title:       { type: String, required: true },
  description: { type: String, required: true },
  techStack:   { type: [String], required: true },
  githubLink:  { type: String, required: true },
  liveLink:    { type: String, default: "" },
  order:       { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model("Project", projectSchema);
