# N5: REST-style API (Students)

## How to run

cd set2/n5-api
node index.js

The server runs at `http://localhost:7000`.

## Endpoints

* **GET** `/api/students` - Returns all students.
* **GET** `/api/students/:id` - Returns one student, or a 404 message if the id does not exist.
* **POST** `/api/students` - Adds a new student from the JSON body and returns it.
* **PUT** `/api/students/:id` - Updates an existing student.
* **DELETE** `/api/students/:id` - Removes a student.
