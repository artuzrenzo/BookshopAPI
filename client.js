const axios = require('axios');

async function getAllBooks() {
  try {
    const res = await axios.get('http://localhost:3000/books');
    console.log('All Books:', res.data);
  } catch (err) {
    console.error(err);
  }
}

function getBookByISBN(isbn) {
  axios.get(`http://localhost:3000/books/isbn/${isbn}`)
    .then(res => console.log('Book by ISBN:', res.data))
    .catch(err => console.error(err.response?.data));
}

async function getBooksByAuthor(author) {
  const res = await axios.get(`http://localhost:3000/books/author/${author}`);
  console.log('Books by Author:', res.data);
}

async function getBooksByTitle(title) {
  const res = await axios.get(`http://localhost:3000/books/title/${title}`);
  console.log('Books by Title:', res.data);
}

getAllBooks();
getBookByISBN('1111');
getBooksByAuthor('John Smith');
getBooksByTitle('Node');
