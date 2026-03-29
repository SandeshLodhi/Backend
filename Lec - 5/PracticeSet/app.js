const http = require('http');
const requestHandler = require('./Calculator');


const server = http.createServer(requestHandler);


server.listen(8080 , ()=>{
    console.log("Server is listening on Port 8080");
})