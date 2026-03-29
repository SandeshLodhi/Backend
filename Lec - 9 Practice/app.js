//Core Module
const path = require('path');
//External Module
const express = require('express');
//Local Module 
const rootDir = require('./utils/pathUtil');
 // Local Module
 const homeRouter = require('./routes/homeRouter');
 const contactRouter = require('./routes/contactRouter');

const app = express();

app.use(express.urlencoded()); // body data 

app.use(homeRouter);
app.use(contactRouter);

app.use((req,res, next)=> {
     res.sendFile(path.join(rootDir, './views/404.html'));

})

app.listen(8080, ()=>{ /// Server is listing on 8080
    console.log("Server is listenig on 8080");
});