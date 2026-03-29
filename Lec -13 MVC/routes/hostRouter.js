// External Path
const express = require('express');
const hostRouter = express.Router();

//Local Module 

const homesController = require("../controllers/hostController");

hostRouter.get('/add-home',homesController.getAddHome );
hostRouter.post('/add-home',homesController.postAddHome);

hostRouter.get('/host-home-list',homesController.getHostHomes);

module.exports = hostRouter;
