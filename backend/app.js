const express = require('express');
const app = express();
const port = 4000;
const axios = require('axios')
app.use(express.json());


app.post("/otp-verify",(req,res)=>{

console.log(req.params,req.body)

})

app.listen(4000,()=>{})