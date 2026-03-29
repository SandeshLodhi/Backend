//Core Module 
const path = require('path');

// require express // it is a external module 
const express = require('express');
// require body-parser
// const bodyParser = require('body-parser');

// Require the local Module 
const storeRouter = require('./routes/storeRouter');
const hostRouter = require("./routes/hostRouter");
const rootDir = require("./utils/pathUtils");
const errorsController = require("./controllers/errors")

const app = express();

app.set('view engine','ejs');
app.set('views', 'views');
// use bodyparser
// app.use(bodyParser.urlencoded()); // post data ko object me convert karta hai 
// Laster version me bodyparser ki jarurat nhi express ke sath install hota hai
app.use(express.urlencoded());

app.use(storeRouter);
app.use("/host",hostRouter);

app.use(express.static(path.join(rootDir, 'public')));

 // This is for handling 404 page 
 app.use(errorsController.pageNotFound);


app.listen(8080,()=> {
    console.log("Server is listening on http://localhost:8080/");
})