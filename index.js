const express = require("express");
const app = express();

const connectWithDb = require("./config/database")



connectWithDb();

app.listen(4000,()=>{
    console.log('server started successfully')
})