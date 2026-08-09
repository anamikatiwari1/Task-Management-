const taskRoutes = require("./routes/taskRoutes");
const userRoutes = require("./routes/userRoutes");
const express = require("express");
const cors = require("cors");
require("./config/db"); // establishes the PostgreSQL connection pool

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/users", userRoutes);
app.use("/api/tasks", taskRoutes);

app.get("/", (req, res) => {
  res.send("Task Management Backend Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
