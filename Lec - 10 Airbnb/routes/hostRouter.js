// Core Module
 const path = require('path');

// External Path
const express = require('express');
const hostRouter = express.Router();

//Local Module 
const rootDir = require("../utils/pathUtils");

hostRouter.get('/add-home', (req, res ,next)=> { // add-home get ki hai 
    res.sendFile(path.join(rootDir,'./views/addHome.html'));
});

hostRouter.post('/add-home', (req, res ,next)=> { // add-home post ki hai 
    console.log(req.body);
    res.sendFile(path.join(rootDir, './views/homeadded.html'));
});

module.exports = hostRouter;