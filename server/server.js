const express = require('express');
const app = express();
require('dotenv').config();
const port = process.env.PORT || 3000;
const cors = require("cors")
const colors = require('colors');
const connectDb = require('./dbConnect/connectDb');
const { errorHandler } = require('./middleware/errorHandler');

connectDb();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// app.use(cors);
app.use(cors())


app.get('/', (req, res) => {
  res.send('Hello World!');
});


//Admin Routes

app.use('/api/admin', require('./routes/adminRoutes'));

app.use('/api/form' , require('./routes/formRoutes'));

app.use(errorHandler);


app.listen(port, () => {
  console.log(`Server is running on port : ${port}`.bgGreen);
});