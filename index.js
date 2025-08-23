import express from "express";
const app = express();

import dotenv from "dotenv";
dotenv.config("./.env");

import connectDb from "./config/database.js";
import shorturl from "./routes/shorturl.route.js";




app.use(express.json());
app.use(express.urlencoded({extended:true}));




app.use("/api/create",shorturl)



connectDb();

app.listen(4000,()=>{
    console.log('server started successfully')
})