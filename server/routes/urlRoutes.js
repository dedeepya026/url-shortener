const express = require("express");
const shortid = require("shortid");
const Url = require("../models/Url");

const router = express.Router();

// Create short URL
router.post("/shorten", async (req, res) => {
  const { longUrl } = req.body;

  const shortCode = shortid.generate();

  const newUrl = new Url({ longUrl, shortCode });
  await newUrl.save();

  res.json({
    shortUrl: `http://localhost:8000/${shortCode}`,
  });
});

// Redirect
router.get("/:code", async (req, res) => {
  const url = await Url.findOne({ shortCode: req.params.code });

  if (url) {
    return res.redirect(url.longUrl);
  } else {
    return res.status(404).send("URL not found");
  }
});

module.exports = router;
