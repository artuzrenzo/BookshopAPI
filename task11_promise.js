const axios = require('axios');

axios.get('http://localhost:3000/books/isbn/1111')
  .then(res => {
    console.log('Book by ISBN:', res.data);
  })
  .catch(err => {
    console.error('Error:', err.message);
  });
