const express = require('express');
const Routes= express.Router();
const userControllers=require('../controllers/user-controller')

Routes.post('/registerUser',userControllers.registerUserController)
Routes.post('/loginUser',userControllers.loginUserController)

module.exports=Routes;