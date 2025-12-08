import express from "express"
const router = express.Router();

import { createShortUrl } from "../controllers/shorturl.controller.js"

router.post("/c", createShortUrl);



export default router;
