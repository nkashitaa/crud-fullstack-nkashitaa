const express = require("express");
const connectDB = require("./db");
const User = require("./models/User");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

// Routes
app.get("/", (req, res) => {
  res.send("Server is running...");
});

// Add user
app.post("/add", async (req, res) => {
  const { name, email } = req.body;
  const newUser = new User({ name, email });
  await newUser.save();
  res.send("User added");
});

// Get all users
app.get("/users", async (req, res) => {
  const data = await User.find();
  res.json(data);
});

// Start server
app.listen(5000, () => console.log("Server running on port 5000"));
// Update user
app.put("/update/:id", async (req, res) => {
  const { name, email } = req.body;
  await User.findByIdAndUpdate(req.params.id, { name, email });
  res.send("User updated");
});
// Delete user
app.delete("/delete/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.send("User deleted");
});

