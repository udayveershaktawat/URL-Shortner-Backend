const mongoose = require("mongoose");
require("dotenv").config();

const connectWithDb = ()=>{
    mongoose.connect(process.env.DATABASE_URL)
    .then(()=>{console.log("db connected successfully")})
    .catch((error)=>{console.log("error while connecting db",error)})
}

module.exports = connectWithDb