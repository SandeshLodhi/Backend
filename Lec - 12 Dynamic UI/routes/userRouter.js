//Core Module
 const path = require('path');

//External Module
const express = require('express');
const userRouter = express.Router();

// Local Module
const rootDir = require("../utils/pathUtils");
const {registeredHomes} = require("./hostRouter");

userRouter.get("/",(req, res , next)=>{
    // res.sendFile(path.join(__dirname , '../views/home.html'));
    console.log(registeredHomes);
      // res.sendFile(path.join(rootDir, './views/home.html'));
    res.render('home', {
      registeredHomes : registeredHomes,
      PageTitle : 'airbnb',
      currentPage: 'Home'
    });
});

module.exports = userRouter;