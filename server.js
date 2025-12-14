const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const app = express();
const PORT = 9000;

// MongoDB connection string
const MONGO_URI = "mongodb://localhost:27017/myApp";

// Connect to MongoDB
mongoose.connect(MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.error("MongoDB connection error:", err));

// Define User schema
const userSchema = new mongoose.Schema({
  email: String,
  password: String
});
const User = mongoose.model("User", userSchema);

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public")); // For serving HTML/CSS

// Handle form submission
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = new User({ email, password });
    await user.save();
    res.send("✅ User data saved to MongoDB!");
  } catch (err) {
    console.error("Error saving user:", err);
    res.status(500).send("Failed to save user data");
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(` Server is running at http://localhost:${PORT}`);
});