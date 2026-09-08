import http from "http"
import {getAllTeams} from "./teams.js"


const parseJsonBody = (req) => {
    return new Promise((resolve, reject) => {
        let body = "";
        req.on("data", (chunk) => {
            body += chunk.toString();
        });
        req.on("end", () => {
            try {
                const jsonBody = JSON.parse(body);
                resolve(jsonBody);
            } catch (error) {
                reject(error);
            }
        });
    });
}

const server = http.createServer((req, res) => {

    res.setHeader("Content-Type", "text/html")

    if(req.url === "/" && req.method === "GET") {
        const teams = getAllTeams();
        res.write("<h1>Teams List</h1>");
        res.write(JSON.stringify(teams));

    } else {
        res.statusCode = 404;
        res.write("<h1>404 Not Found</h1>");
    }

    res.end();

})


const PORT = 3000;

server.listen(PORT, () => {
    console.log(`server is up on port ${PORT}`)
})


