// Full Name: Jasmine De Leon Santos
// Section: IV-BSIT-B
// Activity: N5 - REST-style API (Students)
// Date: December 5, 2026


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

// Sends a JSON response with a status code.
function sendJSON(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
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

const server = http.createServer((req, res) => {

  const parts = req.url.split("?")[0].split("/").filter(Boolean);  // Split the address into parts. For "/api/students/2" we get: ["api", "students", "2"]
  const method = req.method; // GET, POST, PUT, or DELETE
  const id = parts[2]; // the id from the address, if there is one

  // Only /api/students and /api/students/:id exist.
  if (parts[0] !== "api" || parts[1] !== "students" || parts.length > 3) {
    return sendJSON(res, 404, { message: "Route not found" });
  }

  // GET /api/students - all students
  if (method === "GET" && id === undefined) {
    return sendJSON(res, 200, students);
  }

  // POST /api/students - add a new student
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

    // GET /api/students/:id - one student
    if (method === "GET") {
      return sendJSON(res, 200, student);
    }

    // PUT /api/students/:id - update a student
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

    // DELETE /api/students/:id - remove a student
    if (method === "DELETE") {
      students = students.filter((s) => s.id !== student.id);
      return sendJSON(res, 200, { message: "Student deleted", student });
    }
  }

  // Any other method, like PATCH, is not supported.
  sendJSON(res, 405, { message: "Method not allowed" });
});

server.listen(PORT, () => {
  console.log(`API is running at http://localhost:${PORT}/api/students`);
});