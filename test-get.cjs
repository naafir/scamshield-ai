const http = require('http');

const options = { hostname: '127.0.0.1', port: 5000, path: '/', method: 'GET', timeout: 3000 };

const req = http.request(options, (res) => {
  console.log('StatusCode', res.statusCode);
  let body='';
  res.on('data', d => body += d);
  res.on('end', () => { console.log('Body:', body); });
});
req.on('error', (e) => console.error('Error:', e.message));
req.end();
