const express = require("express")
const app  = express()
const connection  = require('./connection.js')
const Users  = require('./models/userSchema.js')
app.use(express.json())

app.get('/health',(req,res)=>{
    res.status(200).json({
        status : true,
        message : "Server is working fine"
    })    
})

// add User
app.post('/addUser', async (req, res)=>{
    const { name , age} = req.body;

    try{
        // const small = new Users(req.body);
        // await small.save();
        // or 
        await Users.create(req.body)
        res.status(200).json({
            status: true,
            message: "User add Successfully"
        })
    } catch(error){
        res.status(500).json({
            status: false,
            message: error.message
        })
    }

})
// get All Users
app.get('/getUser', async(req, res)=>{
    try{
        let data =  await Users.find()
        res.status(200).json({
            status: true,
            message: "User Fetched Successfully",
            data 
        })
    } catch(error){
        res.status(500).json({
            status: false,
            message: error.message
        })
    }

  
})



connection()
const PORT = 5000;
app.listen(PORT, ()=>{
    console.log(`Server is running on ${PORT}`)
})