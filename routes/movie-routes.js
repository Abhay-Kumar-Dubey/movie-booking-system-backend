const express = require('express');
const {addMovieController,deleteMovieController} = require('../controllers/movie-controller');

const Routes = express.Router();

Routes.post('/addMovie', addMovieController);
Routes.post('/deleteMovie/:id',deleteMovieController);

module.exports=Routes;