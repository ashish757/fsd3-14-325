import { log } from "console";
import http from "http"

const server = http.createServer((req, res) => {

    res.setHeader("Content-Type", "text/html")
    res.end("<h1 style='color: red;'>Hello, World!</h1>")
})


const PORT = 4444;

server.listen(PORT, () => {
    console.log(`server is up on port ${PORT}`)
})


