const axios = require('axios');

axios.post('http://localhost:5000/api/analyze', { message: 'Test message: click here to claim' }, { timeout: 5000 })
  .then(res => {
    console.log('Status:', res.status);
    console.log('Body:', res.data);
  })
  .catch(err => {
    if (err.response) {
      console.error('Response error:', err.response.status, err.response.data);
    } else {
      console.error('Request error:', err.message);
    }
  });
