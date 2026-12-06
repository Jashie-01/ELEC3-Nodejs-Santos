// Full Name: Jasmine De Leon Santos
// Section: IV-BSIT-B
// Activity: N6 - Middleware and API Testing (Students)
// Date: December 6, 2026


// Built-in module: http comes with Node.js, so nothing to install.
const http = require("http");

const PORT = 7000;

// Our database is just an array kept inside the program.
// It resets to these three students every time the server restarts.
let students = [
  { id: 1, name: "Tanjiro Kamado", course: "BSIT" },
  { id: 2, name: "Giyu Tomioka", course: "BSCS" },
  { id: 3, name: "Nezuko Kamado", course: "BSIT" },
];

// The id for the next student we add (so ids are never reused after a delete).
let nextId = 4;

//>>>> MIDDLEWARE

// A middleware is a function that runs after a request arrives but before the route handler. It gets req, res, and next.
// Calling next() passes the request on to the next step.

// Middleware 1 - logger. Prints the method, URL, and date/time of every request.
function logger(req, res, next) {
  const time = new Date().toLocaleString();
  console.log(`[${time}] ${req.method} ${req.url}`);
  next(); // without this, the request would get stuck here
}

// Middleware 2 - sets the Content-Type header for all responses, so the route handlers don't have to repeat it.
function jsonHeader(req, res, next) {
  res.setHeader("Content-Type", "application/json");
  next();
}

// The middleware run in this order, one after the other.
const middlewares = [logger, jsonHeader];

// Runs each middleware in order. When they are all done, it calls the route handler (finalHandler).
function runMiddleware(req, res, finalHandler) {
  let index = 0;

  function next() {
    if (index < middlewares.length) {
      const current = middlewares[index];
      index++;
      current(req, res, next); // run the middleware, and give it "next"
    } else {
      finalHandler(req, res); // no more middleware, so go to the route handler
    }
  }

  next();
}


// >>>> ROUTE HANDLER

// Sends a JSON response with a status code.
// The Content-Type header is already set by the jsonHeader middleware.
function sendJSON(res, statusCode, data) {
  res.statusCode = statusCode;
  res.end(JSON.stringify(data)); // JSON.stringify turns our data into JSON text
}

// Reads the JSON body that the client sent (used by POST and PUT).
// The body arrives in small pieces ("chunks"), so we collect them first.
function readBody(req, callback) {
  let body = "";
  req.on("data", (chunk) => {
    body += chunk;
  });
  req.on("end", () => {
    try {
      callback(null, JSON.parse(body)); // JSON.parse turns JSON text into an object
    } catch (err) {
      callback(err); // the body was not valid JSON
    }
  });
}

function handleRoutes(req, res) {
  // Split the address into parts. For "/api/students/2" we get: ["api", "students", "2"]
  const parts = req.url.split("?")[0].split("/").filter(Boolean);
  const method = req.method; // GET, POST, PUT, or DELETE
  const id = parts[2]; // the id from the address, if there is one

  // Only /api/students and /api/students/:id exist.
  if (parts[0] !== "api" || parts[1] !== "students" || parts.length > 3) {
    return sendJSON(res, 404, { message: "Route not found" });
  }

  // GET /api/students  -> all students
  if (method === "GET" && id === undefined) {
    return sendJSON(res, 200, students);
  }

  // POST /api/students  -> add a new student
  if (method === "POST" && id === undefined) {
    return readBody(req, (err, data) => {
      if (err) {
        return sendJSON(res, 400, { message: "Invalid JSON" });
      }
      if (!data.name || !data.course) {
        return sendJSON(res, 400, { message: "name and course are required" });
      }
      const newStudent = { id: nextId++, name: data.name, course: data.course };
      students.push(newStudent);
      sendJSON(res, 201, newStudent); // 201 = Created
    });
  }

  // The remaining routes all need an id in the address.
  if (id !== undefined) {
    // Find the student with this id (the id from the address is text, so we change it to a number).
    const student = students.find((s) => s.id === Number(id));

    if (!student) {
      return sendJSON(res, 404, { message: "Student not found" });
    }

    // GET /api/students/:id  -> one student
    if (method === "GET") {
      return sendJSON(res, 200, student);
    }

    // PUT /api/students/:id  -> update a student
    if (method === "PUT") {
      return readBody(req, (err, data) => {
        if (err) {
          return sendJSON(res, 400, { message: "Invalid JSON" });
        }
        // Only change the fields that were sent.
        if (data.name) student.name = data.name;
        if (data.course) student.course = data.course;
        sendJSON(res, 200, student);
      });
    }

    // DELETE /api/students/:id  -> remove a student
    if (method === "DELETE") {
      students = students.filter((s) => s.id !== student.id);
      return sendJSON(res, 200, { message: "Student deleted", student });
    }
  }

  // Any other method, like PATCH, is not supported.
  sendJSON(res, 405, { message: "Method not allowed" });
}

// Every request goes through the middleware first, then to the route handler.
const server = http.createServer((req, res) => {
  runMiddleware(req, res, handleRoutes);
});

server.listen(PORT, () => {
  console.log(`API is running at http://localhost:${PORT}/api/students`);
});