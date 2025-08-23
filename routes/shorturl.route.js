const express = require("express");
const router = express.Router();

const { createShortUrl } = require("../controllers/shorturl.controller");

router.post("/", createShortUrl);

module.exports = router;
