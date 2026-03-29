// require the express 
const express = require('express');
// require the body-parser for post data  covert in the object and readable form 
const bodyParser = require('body-parser'); 
const app = express(); // 

// use body parser
app.use(bodyParser.urlencoded());


// Two dummy middleware
app.use((req , res, next)=>{
 console.log("First Dummy Middleware",req.url , req.method);
 next();
});

app.use((req, res , next)=>{
    console.log("Second Dummy middleware", req.url , req.method);
    //res.send("<h3>Hi this is second middleware .</h3>")
    next();    
});

// app.use((req, res , next)=>{
//     console.log("Third response middleware", req.url , req.method);
//     res.send("<h1>This is Third Middleware.</h1>");    
// });

app.get("/", (req, res, next)=>{
    console.log("handling / for get", req.url , req.method);
    res.send(`<h1>Welcome to My first Express js Page</h1>`);
});

app.get("/contact-us", (req, res, next)=>{
    console.log("handling /contact-us for get", req.url , req.method );
    res.send(`<h1>Please give your details here</h1>
        <form action="/contact-us" method="POST">
        <label for="first">Name</label>
        <input type="text" name="name" id="first" placeholder="Enter your name" /><br>
        <label for="second">E-mail</label>
        <input type="email" name="email" id="second" placeholder="Enter your email" /><br>
        <input type="submit" />
        </form>
        `);
});

app.post("/contact-us", (req, res, next)=>{
    console.log("handling /contact-us for post", req.url , req.method, req.body);
    res.send(`<h1>We will connect you shortly.</h1>`);

});

app.listen(8080, ()=>{ /// Server is listing on 8080
    console.log("Server is listenig on 8080");
});