const http = require('http');
const testingSyntax = require('./syntax');
const runtime = require('./runtime');
const logical = require('./logical');
const server = http.createServer((req, res) => {
    console.log(req.url , req.method);
   // testingSyntax(); // calling the sytax
   // runtime(); // Call runtime
   logical();
});
const port = 3002;
server.listen(port, ()=>{
    console.log(`Server is running on address http://localhost:${port}`);
});