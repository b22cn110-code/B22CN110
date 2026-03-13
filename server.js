const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");

const studentRoutes = require("./routes/StudentRoutes");

const app = express();

app.use(bodyParser.json());



mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.loh(err));


app.use("/api",studentRoutes);

app.listen(3000, () => {
    console.log("server running on port 3000");
});