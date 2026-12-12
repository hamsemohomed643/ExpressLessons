const express=require('express')

const app=express()
const port=6000;
app.use(express.json())

app.get('/',(req,res)=>{
    res.send("Welcome to Zaad API")
})
app.get('/balance',(req,res)=>{
    res.json({name:"zaad",balance:1000},{
        address:"Hargiesa",phone:"123456789"
    })
})



//post request
let array=[];
app.post('/balance',(req,res)=>{
    const bookig={name,balance,address,phone}=req.body;
    array.push(bookig);
    res.json({message:"Booking successful",data:array})
})

app.listen(6000,()=>{
    console.log("Server is running on port 6000")
})




http://localhost:6000/    --Get
http://localhost:6000/balance --Get
http://localhost:6000/balance --POST



const connetDB=async()=>{
    await mongoose.connect('mongodb://localhost:27017/zaad');
    console.log("Database connected successfully")

}
module.exports=connetDB;

export getbalnce=async(req,res)=>{ 
    const balance=await zaad.find();
} res.json(balance)

expoert createbalanc=async(req,res)=>{
    const bl=awiat zaad.create(req,body);
}

const exress=require('express');
const rout=express.Router();
const{getbalance,createbalance}=require('../controllers/zaadController')

rout.get('/',getbalance);
rout.post('/',createbalance);
