import mongoose from "mongoose"
// import dotenv from "./.env";  


const connectWithDb = ()=>{
    mongoose.connect(process.env.DATABASE_URL)
    .then(()=>{console.log("db connected successfully")})
    .catch((error)=>{console.log("error while connecting db",error)})
}

export default connectWithDb