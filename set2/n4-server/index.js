// Full Name: Jasmine De Leon Santos
// Section: IV-BSIT-B
// Activity: N4 - Basic HTTP Server
// Date: December 5, 2026


const http = require("http"); // Built-in module: "http" comes with Node.js, so nothing to install.

const PORT = 8000;

// createServer runs this function every time someone visits the server.
// req (request) = what the browser asks for. res (response) = what we send back.
const server = http.createServer((req, res) => {
  
  const url = req.url; // req.url is the part of the address after the host, like "/" or "/about"

  if (url === "/") {
    
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" }); // 200 = OK. The Content-Type tells the browser we are sending HTML.
    res.end(`
      <h1>Welcome, and this is my Node.js server</h1>
      <p>Name: Jasmine De Leon Santos</p>
      <p>Section: IV-BSIT-B</p>
      <p><a href="/about">About</a> | <a href="/contact">Contact</a></p>
    `);
  } else if (url === "/about") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(`
      <h1>About Me</h1>
      <p>Hi! I am Jasmine De Leon Santos, currently a 4th year BSIT student at PSU Lingayen Campus, and this server is my 4th activity.</p>
      <p><a href="/">Back to Home</a></p>
    `);
  } else if (url === "/contact") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(`
      <h1>Contact</h1>
      <p>Email: jasminesantos008@example.com</p>
      <p>GitHub: https://github.com/Jashie-01</p>
      <p><a href="/">Back to Home</a></p>
    `);
  } else {
    
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" }); // 404 = Not Found, for any other address.
    res.end(`
      <h1>404</h1>
      <p>Page not found</p>
      <p><a href="/">Back to Home</a></p>
    `);
  }
});

// listen makes the server wait for visitors on port 8000.
// The function runs once when the server has started.
server.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});