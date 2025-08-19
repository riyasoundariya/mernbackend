require("dotenv").config();
const express = require("express");
const app = express();

require("./db/Connect");
const users = require("./models/userSchema");
const cors = require("cors");
const router = require("./routes/router");

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}))

app.use(router);

app.get('/',(req,res)=>{
    res.send('hello world')
})


const port = 10000;



app.listen(port, () => {
    console.log({ port });
});