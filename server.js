const express = require('express');
require('dotenv').config();
const app = express();
const connectDb = require('./database/db');

connectDb;
app.use(express.json());

app.listen(process.env.PORT,()=>{
  console.log(`Server is running on ${process.env.PORT}`);
});