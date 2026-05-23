const express=require('express');
const cors = require('cors');
const app=express();
const TaskRouter = require('./routes/TaskRoute');

require('dotenv').config(); 
const port=parseInt(process.env.PORT) || 8080;

require('./models/db');

app.use(cors());
app.use(express.json());

app.use('/tasks',TaskRouter);
app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
});

