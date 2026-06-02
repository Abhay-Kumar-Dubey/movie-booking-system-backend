const express = require('express');
require('dotenv').config();
const app = express();
const connectDb = require('./database/db');

const MovieRoutes = require('./routes/movie-routes')
const TheaterRoutes = require('./routes/theater-routes')
const UserRoutes = require('./routes/user-routes')

connectDb;
app.use(express.json());
app.use('/api/v1/movies',MovieRoutes);
app.use('/api/v1/theater',TheaterRoutes);
app.use('/api/v1/user',UserRoutes);

app.listen(process.env.PORT,()=>{
  console.log(`Server is running on ${process.env.PORT}`);
});