const axios = require("axios");

// Task 10 - Async/Await
async function getAllBooks() {
  const response = await axios.get("http://localhost:5000/books");
  console.log("All Books:", response.data);
}
getAllBooks();

// Task 11 - Promises
axios.get("http://localhost:5000/books/isbn/1")
  .then(res => console.log("ISBN:", res.data));

// Task 12
axios.get("http://localhost:5000/books/author/Paulo Coelho")
  .then(res => console.log("Author:", res.data));

// Task 13
axios.get("http://localhost:5000/books/title/The Alchemist")
  .then(res => console.log("Title:", res.data));
