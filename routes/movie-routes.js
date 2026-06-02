const express = require('express');
const {addMovieController,deleteMovieController} = require('../controllers/movie-controller');
const tokenMiddleware = require('../middlewares/token-validation');

const Routes = express.Router();

Routes.post('/addMovie',tokenMiddleware, addMovieController);
Routes.post('/deleteMovie/:id',tokenMiddleware, deleteMovieController);

module.exports=Routes;