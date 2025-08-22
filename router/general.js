const express = require('express');
const axios = require("axios");
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


// Register a new user
public_users.post("/register", (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  // Validate input
  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }

  // Check if user already exists
  let userExists = users.filter((user) => user.username === username);
  if (userExists.length > 0) {
    return res.status(409).json({ message: "Username already exists" });
  }

  // Add new user
  users.push({ username: username, password: password });
  return res.status(200).json({ message: "User successfully registered. You can now login." });
});


// Get the book list available in the shop
//All Books with Promises
public_users.get('/promise/books', (req, res) => {
  new Promise((resolve, reject) => {
    if (books) {
      resolve(books);
    } else {
      reject("No books found");
    }
  })
  .then((result) => res.status(200).send(JSON.stringify(result, null, 4)))
  .catch((err) => res.status(500).json({ message: err }));
});

//All Books with async/await
public_users.get('/async/books', async (req, res) => {
  try {
    const getBooks = () => Promise.resolve(books);
    const result = await getBooks();
    return res.status(200).send(JSON.stringify(result, null, 4));
  } catch (err) {
    return res.status(500).json({ message: err });
  }
});



// Get book details based on ISBN
// Using Promises
public_users.get('/promise/isbn/:isbn', (req, res) => {
  const isbn = req.params.isbn;

  new Promise((resolve, reject) => {
    if (books[isbn]) {
      resolve(books[isbn]);
    } else {
      reject("Book not found");
    }
  })
    .then((result) => res.status(200).send(JSON.stringify(result, null, 4)))
    .catch((err) => res.status(404).json({ message: err }));
});

// Using async/await
public_users.get('/async/isbn/:isbn', async (req, res) => {
  try {
    const isbn = req.params.isbn;
    const getBook = () => Promise.resolve(books[isbn]);

    const result = await getBook();
    if (result) {
      return res.status(200).send(JSON.stringify(result, null, 4));
    } else {
      return res.status(404).json({ message: "Book not found" });
    }
  } catch (err) {
    return res.status(500).json({ message: err });
  }
});
  
// Get book details based on author
// Using Promises
public_users.get('/promise/author/:author', (req, res) => {
  const author = req.params.author;

  new Promise((resolve, reject) => {
    const filtered = Object.values(books).filter(
      (book) => book.author.toLowerCase() === author.toLowerCase()
    );
    if (filtered.length > 0) {
      resolve(filtered);
    } else {
      reject("No books found for this author");
    }
  })
    .then((result) => res.status(200).send(JSON.stringify(result, null, 4)))
    .catch((err) => res.status(404).json({ message: err }));
});

// Using async/await
public_users.get('/async/author/:author', async (req, res) => {
  try {
    const author = req.params.author;
    const getBooks = () =>
      Promise.resolve(
        Object.values(books).filter(
          (book) => book.author.toLowerCase() === author.toLowerCase()
        )
      );

    const result = await getBooks();
    if (result.length > 0) {
      return res.status(200).send(JSON.stringify(result, null, 4));
    } else {
      return res.status(404).json({ message: "No books found for this author" });
    }
  } catch (err) {
    return res.status(500).json({ message: err });
  }
});



// Get all books based on title
// Using Promises
public_users.get('/promise/title/:title', (req, res) => {
  const title = req.params.title;

  new Promise((resolve, reject) => {
    const filtered = Object.values(books).filter(
      (book) => book.title.toLowerCase() === title.toLowerCase()
    );
    if (filtered.length > 0) {
      resolve(filtered);
    } else {
      reject("No books found with this title");
    }
  })
    .then((result) => res.status(200).send(JSON.stringify(result, null, 4)))
    .catch((err) => res.status(404).json({ message: err }));
});

// Using async/await
public_users.get('/async/title/:title', async (req, res) => {
  try {
    const title = req.params.title;
    const getBooks = () =>
      Promise.resolve(
        Object.values(books).filter(
          (book) => book.title.toLowerCase() === title.toLowerCase()
        )
      );

    const result = await getBooks();
    if (result.length > 0) {
      return res.status(200).send(JSON.stringify(result, null, 4));
    } else {
      return res.status(404).json({ message: "No books found with this title" });
    }
  } catch (err) {
    return res.status(500).json({ message: err });
  }
});



//  Get book review
public_users.get('/review/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  if (books[isbn]) {
    return res.send(JSON.stringify(books[isbn].reviews, null, 4));
  } else {
    return res.status(404).json({ message: "Book not found" });
  }
});


module.exports.general = public_users;
