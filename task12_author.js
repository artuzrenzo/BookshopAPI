const axios = require('axios');

async function getBooksByAuthor() {
  try {
    const response = await axios.get('http://localhost:3000/books/author/John%20Smith');
    console.log('Books by Author:', response.data);
  } catch (error) {
    console.error('Error:', error.message);
  }
}

getBooksByAuthor();
