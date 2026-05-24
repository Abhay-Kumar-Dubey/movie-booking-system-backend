const express = require('express');
const addMovieController = require('../controllers/movie-controller');

const Routes = express.Router();

Routes.post('/addMovie', addMovieController);

module.exports=Routes;