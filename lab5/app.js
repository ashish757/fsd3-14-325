import express from 'express'

const app = express()


app.get("/", (req, res) => {
    res.send("Hello World")
})

app.get("/about", (req, res) => {
    res.send("WE are Charlie Kirk")
})




app.listen(5005, () => {
    console.log("SERVER is UP");
})