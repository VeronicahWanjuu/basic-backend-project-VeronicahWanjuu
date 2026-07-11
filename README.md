# Basic Backend Project

A vanilla Node.js backend server built without any external frameworks (no Express). This project demonstrates core backend concepts using only Node's built-in `http` module.

## What This Project Does

This server handles multiple routes, returns both plain text and JSON responses, reads query parameters from the URL, and is organized into a clean, modular folder structure (routes, controllers, data).

## Tech Stack

- Node.js
- Built-in `http` module (no Express, no external dependencies)

## Project Structure
basic-backend/
├─ server.js          # Entry point, creates and starts the server
├─ routes/
│  └─ routes.js        # Maps incoming URLs to the correct controller
├─ controllers/
│  ├─ homeController.js
│  ├─ aboutController.js
│  └─ dataController.js
└─ data/                # Reserved for static/JSON data files

## Routes

| Route | Method | Description |
|---|---|---|
| `/` | GET | Returns "Hello, World!" |
| `/about` | GET | Returns a short about message |
| `/data` | GET | Returns a JSON object (name, age) |
| `/greet?name=YourName` | GET | Reads a query parameter and returns a personalized greeting |
| any other route | GET | Returns 404 "Page not found" |

## How to Run

1. Clone this repo:
```bash
git clone https://github.com/YOUR-USERNAME/basic-backend-project-VeronicahWanjuu.git
```
2. Navigate into the folder:
```bash
cd basic-backend-project-VeronicahWanjuu
```
3. Run the server:
```bash
node server.js
```
4. Open your browser and visit:
http://localhost:3000
http://localhost:3000/about
http://localhost:3000/data
http://localhost:3000/greet?name=Vero

## What I Learned

- How to create an HTTP server using Node's built-in `http` module
- How the request-response cycle works (`req` and `res`)
- How to implement basic routing without a framework
- How to read query parameters from a URL
- How to send both plain text and JSON responses
- How to refactor a single-file app into a modular folder structure (routes/controllers) for better organization and scalability

## Author

Veronicah Wanjuu