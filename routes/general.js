const express = require("express");
const books = require("../data/books");

const router = express.Router();

// Task 1
router.get("/books", (req, res) => {
  res.json(books);
});

// Task 2
router.get("/books/isbn/:isbn", (req, res) => {
  res.json(books[req.params.isbn] || { message: "Not found" });
});

// Task 3
router.get("/books/author/:author", (req, res) => {
  const result = Object.values(books).filter(
    book => book.author.toLowerCase() === req.params.author.toLowerCase()
  );
  res.json(result);
});

// Task 4
router.get("/books/title/:title", (req, res) => {
  const result = Object.values(books).filter(
    book => book.title.toLowerCase() === req.params.title.toLowerCase()
  );
  res.json(result);
});

// Task 5
router.get("/books/review/:isbn", (req, res) => {
  res.json(books[req.params.isbn]?.reviews || {});
});

module.exports = router;
