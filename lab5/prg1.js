import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const app = express();

app.use(express.static(path.join(__dirname, 'pages')));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, 'pages', 'naru.html'))
})

app.get("/about", (req, res) => {
    res.sendFile(path.join(__dirname, 'pages', 'about.html'))
})


app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, 'pages', '404.html'));
})

app.listen(5005, () => {
  console.log("SERVER is UP");
});