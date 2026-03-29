//Core Module
const path = require('path');
//External Module
const express = require('express');
//Local Module 
const rootDir = require('../utils/pathUtil');

const constactRouter = express.Router();

constactRouter.get("/contact-us", (req, res, next)=>{
    res.sendFile(path.join(rootDir, './views/contactus.html'));
});

constactRouter.post("/contact-us", (req, res, next)=>{
    console.log(req.body);
    res.sendFile(path.join(rootDir, './views/contact-success.html'));

})

module.exports =constactRouter;