//Simple Node.js Server
const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) =>{
    console.log(req.url , req.method);
    if(req.url === '/'){
    res.setHeader('Content-Type', 'text/html');
    res.write('<html>');
    res.write('<head><title>Complete Coding</title></head>');
    res.write('<body><h1>Enter Your Details :  </h1>');
    res.write('<form action="/submit-details" method="POST">');
    res.write('<input type="text" name="username" placeholder="Enter Your Name" > <br>');
    res.write('<input type="radio" id="male" name="gender" value="male"  ');
    res.write('label for="male">Male</label>');
    res.write('<input type="radio" id="female" name="gender" value="female" ');
    res.write('<label for="female"> Female </label> <br>'); 
    res.write('<input type="submit" value="Submit" >');
    res.write('</form>');
    res.write('</body>');
    res.write('</html>');
     return res.end();

    } else if(req.url.toLowerCase() === "/submit-details" && req.method == "POST"){
     fs.writeFileSync('user.txt', 'Sandesh Singh Rajpoot');
     res.statusCode = 302;
    }
});



server.listen(3000,()=>{
    console.log("server is listening on 3000");
});