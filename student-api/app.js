const express = require('express');
const app = express();

const connectDB = require('./config/db');
const StudentRoutes= require('./Routes/studentRoutes');
app.use(express.json());



connectDB();

app.use('/student', StudentRoutes);
 const logi=(req,res,next)=>{
    console.log("hello first Middleware is running");
    next();
}
app.use(logi);
app.get('/', (req, res) => {
    res.send("Second middleware is runningclsm");
})


app.listen(3000, () => {
    console.log("Server running on port 3000");
});