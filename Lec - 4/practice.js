//Simple Node.js Server
const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
    console.log(req.url, req.method);

    if(req.url === '/home'){
        res.write('<h1>Welcome to Home Page </h1>');
        return res.end();
    }else if(req.url === '/mens'){
        res.write('<h1>Welcome to Mens collections. </h1>');
        return res.end();
    } else if(req.url === '/women'){
        res.write('<h1>Welcome to Women collections. </h1>');
        return res.end();
    }else if(req.url === '/cart'){
        res.write('<h1>Welcome to Cart</h1>');
        return res.end();
    }else if(req.url === '/kids'){
        res.write('<h1>Welcome to Kids Section.</h1>');
        return res.end();
    }




    res.write(`<html lang="en">
<head>
   <title>Practice Page</title>
</head>
<body>
    <ul>
        <li><a href="/home">Home Page</a></li>
        <li><a href="/mens">Men</a></li>
        <li><a href="/women">Women</a></li>
        <li><a href="/kids">kids</a></li>
        <li><a href="/cart">Cart</a> </li>
    </ul>
</body>
</html>`);
    return res.end();
});



server.listen(8000, () => {
    console.log("server is listening on 8000");
});