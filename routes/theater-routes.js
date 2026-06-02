const express = require('express');
const {addTheaterController,showAllTheaterController,addMovieToTheater}=require('../controllers/theater-controller');
const tokenMiddleware=require('../middlewares/token-validation');
const Routes= express.Router();

Routes.get('/list',tokenMiddleware, showAllTheaterController);
Routes.post('/add',tokenMiddleware, addTheaterController);
Routes.post('/:id/addMovie',tokenMiddleware, addMovieToTheater);
// Routes.delete('/theater/delete',)
// Routes.put('/theater/update',)

module.exports=Routes;