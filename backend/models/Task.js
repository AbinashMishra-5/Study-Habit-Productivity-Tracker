const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: String,
  estimatedMinutes: Number,
  deadline: Date,
  status: {
    type: String,
    enum: ["todo", "in-progress", "done"],
    default: "todo"
  }
}, { timestamps: true });

module.exports = mongoose.model("Task", taskSchema);
