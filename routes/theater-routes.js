const express = require('express');
const {addTheaterController,showAllTheaterController,addMovieToTheater}=require('../controllers/theater-controller')
const Routes= express.Router();

Routes.get('/list',showAllTheaterController);
Routes.post('/add',addTheaterController);
Routes.post('/:id/addMovie',addMovieToTheater);
// Routes.delete('/theater/delete',)
// Routes.put('/theater/update',)

module.exports=Routes;