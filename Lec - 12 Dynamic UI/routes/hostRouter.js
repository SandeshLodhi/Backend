// Core Module
 const path = require('path');

// External Path
const express = require('express');
const hostRouter = express.Router();

//Local Module 
const rootDir = require("../utils/pathUtils");

hostRouter.get('/add-home', (req, res ,next)=> { // add-home get ki hai 
    // res.sendFile(path.join(rootDir,'./views/addHome.html'));
    res.render('addHome', {PageTitle : 'AddHome',
        currentPage: 'addHome'
    });
});

const registeredHomes = [];
hostRouter.post('/add-home', (req, res ,next)=> { // add-home post ki hai 
    console.log(req.body , req.body.houseName);
    registeredHomes.push(req.body);
    // res.sendFile(path.join(rootDir, './views/homeadded.html'));
    res.render('homeadded',{PageTitle : 'HomeAdded Successfully',
        currentPage: 'homeadded'
    });
});

exports.hostRouter = hostRouter;
exports.registeredHomes = registeredHomes;