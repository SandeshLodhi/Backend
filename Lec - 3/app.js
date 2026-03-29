//Simple Node.js Server
const http = require('http');


const server = http.createServer((req, res) =>{
    console.log(req.url , req.method);
    if(req.url === '/'){
    res.setHeader('Content-Type', 'text/html');
    res.write('<html>');
    res.write('<head><title>Complete Coding</title></head>');
    res.write('<body><h1>Welcome to Home </h1> <br> <h2>This Page Built Using By Node.js </body>');
    res.write('</html>');
     return res.end();
    } else if(req.url === '/product'){
     res.setHeader('Contect-Type','text/html');
     res.write('<html>');
     res.write('<head><title>This Second Page </title> </head>');
     res.write('<body> <h1>Checkout the products </h1> </body>');
     res.write('</html>');
     return res.end();
    }
});



server.listen(3000,()=>{
    console.log("server is listening on 3000");
});