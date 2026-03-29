// //Core Modules
// const http = require('http'); isko hta sakte kyoki ab express handle kar lenga


// External Module
const express = require('express'); // Require the Express

// Local Module 
const userRequestHandler =  require('./user'); // yha par ham diiferent name se bhi require kar sakte like RequestHandelr ya fir jo man kare

// Express ko use karne ke liye execute karna hai 
const app = express();

app.get("/",(req, res, next) => { // first middleware
    console.log("Came in first middleware", req.url , req.method);
    // res.send("<h1>Came from First Middleware</h1>");
    next(); // it's call to the next middleware
});

app.post("/submit-details",(req, res, next) => {
    console.log("Came in second Middleware", req.url , req.method);
    res.send("<p>Welcome to Express Js </p>");

});

app.use("/",(req, res, next) => { // first middleware
    console.log("Came in another middleware", req.url , req.method);
    next(); // it's call to the next middleware
});



// const server = http.createServer(app); // ab app use karen se local module automatically start ho jayega 


app.listen(3000, () => {
    console.log("server is listening on 3000");
});