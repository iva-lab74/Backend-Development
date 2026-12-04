//project root

const express = require('express');
const dotenv = require('dotenv');

dotenv.config();

const connectDB = require('./config/db');
connectDB();

//app
const app = express();

app.use(express.json());
app.get('/', (req, res) => {
      res.send('TaskMaster API is running!');
});

//ports
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
});