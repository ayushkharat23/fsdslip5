const http = require("http");
const server = http.createServer(async (req, res) => {

        if (req.url === "/") {

        const response = await fetch("http://localhost:3000/api/user");
        const data = await response.json();

        res.write("Name: " + data.name +"\n");
        res.write("Email: " + data.email);
        res.end();
    }
});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});