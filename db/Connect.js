const mongoose = require("mongoose");

const DB = "mongodb+srv://riya:riya@cluster0.flvbtmp.mongodb.net/allusers"

mongoose.connect(DB, {}).then(() => console.log("connection start")).catch((error) => console.log(error.message));