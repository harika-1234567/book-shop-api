const express = require("express");
const jwt = require("jsonwebtoken");
const books = require("../data/books");
const { authenticate, SECRET } = require("../middleware/auth");

const router = express.Router();

let users = [];

// Task 6 - Register
router.post("/register", (req, res) => {
  const { username, password } = req.body;

  if (users.find(u => u.username === username)) {
    return res.status(400).json({ message: "User already exists" });
  }

  users.push({ username, password });
  res.json({ message: "User registered successfully" });
});

// Task 7 - Login
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  const user = users.find(
    u => u.username === username && u.password === password
  );

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign({ username }, SECRET);
  res.json({ token });
});

// Task 8 - Add/Modify Review
router.put("/books/review/:isbn", authenticate, (req, res) => {
  const { review } = req.body;
  books[req.params.isbn].reviews[req.user.username] = review;
  res.json({ message: "Review added/modified" });
});

// Task 9 - Delete Review
router.delete("/books/review/:isbn", authenticate, (req, res) => {
  delete books[req.params.isbn].reviews[req.user.username];
  res.json({ message: "Review deleted" });
});

module.exports = router;
