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


const userRoutes = require('./routes/api/userRoutes');
const projectRoutes = require('./routes/api/projectRoutes');
const taskRoutes = require('./routes/api/taskRoutes');
const taskItemRoutes = require('./routes/api/taskItemRoutes');

app.use('/api/projects', projectRoutes);
app.use('/api/projects', taskRoutes);

app.use('/api/users', userRoutes);
app.use('/api/tasks', taskItemRoutes);

//ports
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
});