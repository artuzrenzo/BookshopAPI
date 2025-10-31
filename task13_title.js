const axios = require('axios');

async function getBooksByTitle() {
  try {
    const response = await axios.get('http://localhost:3000/books/title/Node.js%20Essentials');
    console.log('Books by Title:', response.data);
  } catch (error) {
    console.error('Error:', error.message);
  }
}

getBooksByTitle();
