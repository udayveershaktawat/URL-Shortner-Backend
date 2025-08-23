import express from "express"
const router = express.Router();

const { createShortUrl } = require("../controllers/shorturl.controller");

router.post("/", createShortUrl);

export default router;
