const express = require("express");
const multer = require("multer");
const uploadFile = require("../service/storage.service");
const songModel = require("../models/song.model");
const router = express.Router();

router.use(express.json());
const upload = multer({ storage: multer.memoryStorage() });

router.post("/songs", upload.single("audio"), async (req, res) => {
  const fileData = await uploadFile(req.file);
  const song = await songModel.create({
    title: req.body.title,
    artist: req.body.artist,
    audio: fileData.url,
    mood: req.body.mood,
  });

  res.status(201).json({
    message: "Song uploaded sucessfully",
    song,
  });
});

router.get("/songs", async (req, res) => {
  const { mood } = req.query;
  const fetchedSongs = await songModel.find({
    mood: mood,
  });

  res.status(200).json({
    fetchedSongs,
  });
});

module.exports = router;