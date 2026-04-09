const mongoose = require("mongoose");

const aboutSchema = new mongoose.Schema({
  name:         { type: String, required: true },
  title:        { type: String, required: true },
  tagline:      { type: String },
  bio:          { type: String, required: true },
  email:        { type: String, required: true },
  location:     { type: String, required: true },
  university:   { type: String, required: true },
  year:         { type: String, required: true },
  degree:       { type: String, required: true },
  github:       { type: String },
  linkedin:     { type: String },
  connectText:  { type: String },
}, { timestamps: true });

module.exports = mongoose.model("About", aboutSchema);
