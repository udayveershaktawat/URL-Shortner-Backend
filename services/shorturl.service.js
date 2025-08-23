import generateNanoId from "../utils/helper.js"




export default createShortUrlService = (url)=>{
    const shortUrl = generateNanoId(7);

        const newUrl = new shortUrl({
            full_url:url,
            short_url:shortUrl

        })

        newUrl.save();
        return shortUrl
}