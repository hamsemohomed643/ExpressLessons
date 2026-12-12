const express=require('express')
const mongoose=require('mongoose')

const app=express()
app.use(e)

//connection
mongoose.connect("mongodb://localhost:27017/Hamse")
.then(()=>{
    console.log("Database connected successfully")
})
.catch((err)=>{
    console.log("Database connection failed")
})

//model
const student=mongoose.model("Ardey",{
    name: String,
    Sname: String,
    age: Number,
    phone: String
})


//routes
app.post('/',async(req,res)=>{
    const Ardey=await student.create(req.body)
    res.json(Ardey)
})
app.delete
app.
app.get('/',(req,res)=>{
    res.send("Hello from express.js")
})

app.get('/contact',(req,res)=>{
    res.send("Contact page")
})

app.get('/about',(req,res)=>{
    res.json({
        name: "Hamse Mohamed Ahmed",
        age: 20,
        phone: "0612345678"
    })
})
app.listen(3000,()=>{
    console.log("Server is running on port 3000")
})