# Event Registration & Ticketing API

A RESTful API for managing **events**, **tickets**, and **users**.  
Built with **Node.js** and **Express.js**, using an **in-memory database (arrays)**.  

This project includes clean routing, controllers, middleware, and a modular structure.

---

## Table of Contents

- [Project Structure](#project-structure)  
- [Features](#features)  
- [Getting Started](#getting-started)  
- [Environment Variables](#environment-variables)  
- [Routes](#routes)  
  - [Event Routes](#event-routes)  
  - [Ticket Routes](#ticket-routes)  
  - [User Routes](#user-routes)  
- [Middleware](#middleware)  
- [Running the Project](#running-the-project)  
- [Testing with Postman](#testing-with-postman)

---

## Project Structure

EVENT_API/
├── controllers/
│ ├── eventController.js
│ ├── ticketController.js
│ └── userController.js
├── database/
│ └── memory.js
├── middleware/
│ ├── 404Handler.js
│ ├── auth.js
│ ├── errorHandler.js
│ ├── logger.js
│ └── role.js
├── modules/
├── routes/
│ ├── eventRoutes.js
│ ├── ticketRoutes.js
│ └── userRoutes.js
├── src/
│ ├── app.js
│ └── server.js
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── README.md


---

## Features

- Manage **Events**: Create, view, update, delete events.  
- Manage **Tickets**: Generate tickets, assign to users, view ticket info.  
- Manage **Users**: Register and manage users.  
- Centralized routing and controllers.  
- Global error handling and custom middleware.  
- Clean modular folder structure.

---

## Getting Started

1. Clone the repository:

```bash
git clone <repository_url>
cd EVENT_API


Install dependencies:

npm install


Create a .env file:

PORT=5000


Run the server:

npm run dev

Routes
Event Routes

POST /events/add – Create a new event

GET /events – View all events

GET /events/:id – Get event details

PUT /events/:id – Update event

DELETE /events/:id – Delete event

Ticket Routes

POST /tickets/generate – Generate a ticket

GET /tickets – View all tickets

GET /tickets/:id – View ticket info

User Routes

POST /users/register – Register a user

GET /users – View all users

DELETE /users/:id – Delete a user

Middleware

logger.js – Logs all incoming requests

404Handler.js – Handles unmatched routes

errorHandler.js – Manages server errors

Running the Project
npm run dev   # Development mode (with nodemon)
npm start     # Production mode


Server runs at:

http://localhost:<PORT>

Testing with Postman

Test event CRUD endpoints

Generate tickets

Manage users

Test GET/POST/PUT/DELETE operations

Verify API responses in JSON format