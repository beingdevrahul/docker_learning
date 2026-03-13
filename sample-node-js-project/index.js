const express = require("express")

const app = express()

app.get("/", (req, res) => {
    res.send("<h1>hello world</h1>")
})

app.listen("8080", () => {
    console.log("server is running 8080")
})

/*
Node v24.13.0
NPM installed v11.6.2
*/

