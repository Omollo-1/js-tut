const http = require('http');

const server = http.createServer((req, res) => {
    console.log('Request event occurred');
    res.end('Hello World');
});

server.listen(5000, () => {
    console.log('Server is listening on port : 5000...');
});