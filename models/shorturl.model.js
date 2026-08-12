import mongoose from "mongoose"

const shorturlSchema = mongoose.Schema({
    full_url:{
        type:String,
        required:true,

    },
    short_url:{
        type:String,
        required:true,
        index:true,
        unique:true
    },
    click:{
        type:Number,
        required:true,
        default:0
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }
});


const shortUrl = mongoose.model("shortUrl",shorturlSchema)

export default shortUrl;
