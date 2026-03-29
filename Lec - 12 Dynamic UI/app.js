//Core Module 
const path = require('path');

// require express // it is a external module 
const express = require('express');
// require body-parser
// const bodyParser = require('body-parser');

// Require the local Module 
const userRouter = require('./routes/userRouter');
const {hostRouter} = require("./routes/hostRouter");
const rootDir = require("./utils/pathUtils");


const app = express();

app.set('view engine','ejs');
app.set('views', 'views');
// use bodyparser
// app.use(bodyParser.urlencoded()); // post data ko object me convert karta hai 
// Laster version me bodyparser ki jarurat nhi express ke sath install hota hai
app.use(express.urlencoded());
app.use(userRouter);
app.use("/host",hostRouter);

app.use(express.static(path.join(rootDir, 'public')));

 // This is for handling 404 page 
 app.use((req, res , next)=>{
    // res.status(404).sendFile(path.join(rootDir,'./views/404.html'));
    res.status(404).render('404',{PageTitle : 'Page Not Found',
        currentPage: '404'
    });
 });


app.listen(8080,()=> {
    console.log("Server is listening on 8080");
})