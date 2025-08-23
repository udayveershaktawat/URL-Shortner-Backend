
// const shortUrl = require("../models/shorturl.model");
const createShortUrlService = require("../services/shorturl.service")


exports.createShortUrl = async(req,res)=>{
    try{
        const {url} = req.body;
        console.log(req.body)
        const shortUrl = await createShortUrlService(url);
        res.send(process.env.APP_URL + shortUrl)
        

    }
    catch(error){

        return res.status(500).json({
        success:false,
        message:error.message
     })
    }
}