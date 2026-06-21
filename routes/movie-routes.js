const express = require('express');
const {addMovieController,deleteMovieController,listMovieController} = require('../controllers/movie-controller');
const tokenMiddleware = require('../middlewares/token-validation');

const Routes = express.Router();

Routes.post('/addMovie',tokenMiddleware, addMovieController);
Routes.post('/deleteMovie/:id',tokenMiddleware, deleteMovieController);
Routes.get('/listMovies', listMovieController);
// Get Movie By Id
// Get Movie By Vote

module.exports=Routes;