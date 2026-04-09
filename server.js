const express = require("express");
const creteDB = require("./createdb.mongodb")
const User = require("./userModules");
const userRoutes = require("./userRoutes");
const app = express();
const port = 2000;
creteDB();

app.get("/", (req, res) => {
    res.send("created");
});
app.use("/", userRoutes);
app.listen(2000, () => {
    console.log("server is running on 2000");
});
