const express = require("express");
const router = express.Router();
const Task = require("../models/Task");
const { requireAuth } = require("../middleware/auth");

// every task route requires a logged-in user
router.use(requireAuth);

router.get("/", async (req, res) => {
  try {
    const tasks = await Task.findAllByUser(req.userId);
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post("/add", async (req, res) => {
  try {
    const { title, description, priority, dueDate } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ message: "Title is required" });
    }

    const newTask = await Task.create({
      userId: req.userId,
      title: title.trim(),
      description,
      priority,
      dueDate,
    });

    res.status(201).json({
      message: "Task added successfully",
      task: newTask,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const existing = await Task.findByIdAndUser(req.params.id, req.userId);
    if (!existing) {
      return res.status(404).json({ message: "Task not found" });
    }

    const updated = await Task.updateById(req.params.id, req.userId, req.body);

    res.json({
      message: "Task updated successfully",
      task: updated,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Task.deleteById(req.params.id, req.userId);

    if (!deleted) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({
      message: "Task deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
