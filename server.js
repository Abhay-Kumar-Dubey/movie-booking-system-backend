const express = require('express');
require('dotenv').config();
const app = express();
const routes = require('./routes/movie-routes')
const connectDb = require('./database/db');

connectDb;
app.use(express.json());
app.use('/api/v1/movies',routes);

app.listen(process.env.PORT,()=>{
  console.log(`Server is running on ${process.env.PORT}`);
});