//Simple Node.js Server
const http = require('http');
const userRequestHandler =  require('./user'); // yha par ham diiferent name se bhi require kar sakte like RequestHandelr ya fir jo man kare

const server = http.createServer(userRequestHandler);





server.listen(3001, () => {
    console.log("server is listening on 3001");
});