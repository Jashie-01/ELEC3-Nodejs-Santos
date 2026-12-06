
# ELEC 3 - Node.js

- Full name: Jasmine De Leon Santos
- Section: IV-BSIT-B
- Course: ELEC 3 - Node.js

This repository contains my activities for ELEC 3 - Node.js.

## Set 1 Activities

| Activity                                 | Description                                                                                                                                                                                                       | Folder                                      |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| N1: Project Setup and Package Management | A Node.js project set up with `npm init`, with `express` as a dependency, `nodemon` as a dev dependency, and a `start` script in `package.json`.                                                        | [set1/n1-setup](set1/n1-setup)               |
| N2: Modular Calculator                   | A command-line calculator split into custom modules `operations.js` and `formatter.js`, using `process.argv`, the built-in `path` module, and error messages for division by zero and unknown operations. | [set1/n2-calculator](set1/n2-calculator)     |
| N3: File Manager with fs and path        | A command-line program that creates, reads, updates, deletes, and lists text files in a `files` folder using the `fs` and `path` modules.                                                                   | [set1/n3-file-manager](set1/n3-file-manager) |

## Set 2 Activities

| Activity                       | Description                                                                                   | Folder                                  |
| ------------------------------ | --------------------------------------------------------------------------------------------- | --------------------------------------- |
| N4: Basic HTTP Server          | A basic HTTP server built with the `http` module, with home, about, contact, and 404 pages. | [set2/n4-server](set2/n4-server)         |
| N5: REST-style API             | A REST-style API for students with GET, POST, PUT, and DELETE endpoints.                      | [set2/n5-api](set2/n5-api)               |
| N6: Middleware and API Testing | The N5 API extended with logger and JSON header middleware, tested with Postman.              | [set2/n6-middleware](set2/n6-middleware) |

## How to Run

Open a terminal in the root of this repository, then run:

| Activity | Commands                                                     |
| -------- | ------------------------------------------------------------ |
| N1       | `cd set1/n1-setup` then `npm install` then `npm start` |
| N2       | `cd set1/n2-calculator` then `node index.js add 12 8`    |
| N3       | `cd set1/n3-file-manager` then `node index.js list`      |
| N4       | `cd set2/n4-server` then `node index.js`                 |
| N5       | `cd set2/n5-api` then `node index.js`                    |
| N6       | `cd set2/n6-middleware` then `node index.js`             |

For N1, run `npm install` first, because the `node_modules` folder is not included in this repository. N2 and N3 do not need any packages.

**N2 commands:** `add`, `subtract`, `multiply`, `divide`, and `average`, each followed by two numbers. Example: `node index.js divide 10 5`

**N3 commands:**

| Command | Example                                          |
| ------- | ------------------------------------------------ |
| create  | `node index.js create notes.txt "Hello"`       |
| read    | `node index.js read notes.txt`                 |
| update  | `node index.js update notes.txt "Hello World"` |
| delete  | `node index.js delete notes.txt`               |
| list    | `node index.js list`                           |

**N4, N5, and N6 are servers.** N4, N5, and N6 do not need any packages either. After running `node index.js`, open the address in your browser or in Postman. Press `Ctrl + C` to stop a server before running the next one.

- N4: `http://localhost:8000` (pages: `/`, `/about`, `/contact`)
- N5 and N6: `http://localhost:7000/api/students`

**N5 and N6 endpoints:**

- **GET** `/api/students` - returns all students.
- **GET** `/api/students/:id` - returns one student, or a 404 message if the id does not exist.
- **POST** `/api/students` - adds a new student from the JSON body and returns it.
- **PUT** `/api/students/:id` - updates an existing student.
- **DELETE** `/api/students/:id` - removes a student.

## Screenshots

### N1: Project Setup and Package Management

![N1 version check](<set1/n1-setup/screenshots/version%20check.png>)
![N1 package.json](<set1/n1-setup/screenshots/finished%20package.json.png>)
![N1 npm start output](<set1/n1-setup/screenshots/npm%20start%20output.png>)

### N2: Modular Calculator

![N2 output](set1/n2-calculator/screenshots/n2_output.png)

### N3: File Manager with fs and path

![N3 create](set1/n3-file-manager/screenshots/N3_create.png)
![N3 read](set1/n3-file-manager/screenshots/N3_read.png)
![N3 update](set1/n3-file-manager/screenshots/N3_update.png)
![N3 delete](set1/n3-file-manager/screenshots/N3_delete.png)
![N3 list](set1/n3-file-manager/screenshots/N3_list.png)

### N4: Basic HTTP Server

![N4 home page](set2/n4-server/screenshots/N4_home_page.png)
![N4 about page](set2/n4-server/screenshots/N4_about.png)
![N4 contact page](set2/n4-server/screenshots/N4_contact.png)
![N4 404 page](set2/n4-server/screenshots/N4_404_error.png)

### N5: REST-style API

* Does not need screenshots according to the instructions

### N6: Middleware and API Testing

![N6 GET all](set2/n6-middleware/screenshots/N6_GET_ALL.png)
![N6 GET one](set2/n6-middleware/screenshots/N6_GET_ONE.png)
![N6 POST](set2/n6-middleware/screenshots/N6_POST.png)
![N6 PUT](set2/n6-middleware/screenshots/N6_PUT.png)
![N6 DELETE](set2/n6-middleware/screenshots/N6_DELETE.png)
![N6 logger output](set2/n6-middleware/screenshots/N6_LOGGER_TERMINAL.png)
