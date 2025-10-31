const express = require('express');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');
const fs = require('fs');
const app = express();

app.use(bodyParser.json());

const SECRET_KEY = 'mysecretkey';
let books = require('./books.json');
let users = require('./users.json');

app.get('/books', (req, res) => {
  res.json(books);
});

app.get('/books/isbn/:isbn', (req, res) => {
  const book = books.find(b => b.isbn === req.params.isbn);
  if (book) res.json(book);
  else res.status(404).json({ message: 'Book not found' });
});

app.get('/books/author/:author', (req, res) => {
  const authorBooks = books.filter(b => b.author.toLowerCase() === req.params.author.toLowerCase());
  res.json(authorBooks);
});

app.get('/books/title/:title', (req, res) => {
  const titleBooks = books.filter(b => b.title.toLowerCase().includes(req.params.title.toLowerCase()));
  res.json(titleBooks);
});

app.get('/books/review/:isbn', (req, res) => {
  const book = books.find(b => b.isbn === req.params.isbn);
  if (book) res.json(book.reviews);
  else res.status(404).json({ message: 'Book not found' });
});

app.post('/register', (req, res) => {
  const { username, password } = req.body;
  if (users.find(u => u.username === username))
    return res.status(400).json({ message: 'User already exists' });

  users.push({ username, password });
  fs.writeFileSync('./users.json', JSON.stringify(users, null, 2));
  res.json({ message: 'User registered successfully' });
});

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const token = jwt.sign({ username }, SECRET_KEY, { expiresIn: '1h' });
  res.json({ message: 'Login successful', token });
});

function authenticate(req, res, next) {
  const token = req.headers['authorization'];
  if (!token) return res.status(403).json({ message: 'Token missing' });

  jwt.verify(token, SECRET_KEY, (err, decoded) => {
    if (err) return res.status(401).json({ message: 'Invalid token' });
    req.user = decoded.username;
    next();
  });
}

app.post('/books/review/:isbn', authenticate, (req, res) => {
  const { review } = req.body;
  const book = books.find(b => b.isbn === req.params.isbn);
  if (!book) return res.status(404).json({ message: 'Book not found' });

  const existing = book.reviews.find(r => r.user === req.user);
  if (existing) existing.review = review;
  else book.reviews.push({ user: req.user, review });

  fs.writeFileSync('./books.json', JSON.stringify(books, null, 2));
  res.json({ message: 'Review added/modified successfully' });
});

app.delete('/books/review/:isbn', authenticate, (req, res) => {
  const book = books.find(b => b.isbn === req.params.isbn);
  if (!book) return res.status(404).json({ message: 'Book not found' });

  book.reviews = book.reviews.filter(r => r.user !== req.user);
  fs.writeFileSync('./books.json', JSON.stringify(books, null, 2));
  res.json({ message: 'Review deleted successfully' });
});

app.listen(3000, () => console.log('Bookshop API running on http://localhost:3000'));
