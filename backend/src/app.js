require('dotenv').config();
const express  = require('express');
const SongRoutes = require("./routes/song.routes")
const cors = require('cors');


const app = express()
app.use(express.json())
app.use(cors());

app.use('/', SongRoutes)

module.exports = app;