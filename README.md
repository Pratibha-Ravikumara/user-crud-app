# React CRUD Application – User Management

This project is a React-based CRUD (Create, Read, Update, Delete) application for managing user data. It is designed with extensibility in mind, allowing new fields to be added with minimal code changes.

## Live Demo

https://storied-meerkat-25fb30.netlify.app/

## Features

- Create User
- View All Users
- Update User
- Delete User
- Form Validation
- Configuration-driven form rendering (extensible architecture)

## Tech Stack

- React
- react-hook-form (form handling & validation)
- JSON-server (mock API)
- CSS / Bootstrap (if used)

---

## Setup Instructions

1. Clone the repository:
   
   git clone https://github.com/Pratibha-Ravikumara/user-crud-app.git
2. Navigate to the project folder:

   cd user-crud-app

3. Install dependencies:

   npm install

4. Start the React application:

   npm start

The app will run at:
http://localhost:3000

---

## Mock API Setup (JSON Server)

1. Start the mock API server:

   npx json-server --watch db.json --port 3001

2. API Base URL:

   http://localhost:3001/users


Available Endpoints:

- GET /users
- POST /users
- PUT /users/:id
- DELETE /users/:id

---

## Extensibility – How to Add New Fields

Form fields are defined in a configuration file:

src/config/UserSchema.js

To add a new field:

1. Open UserSchema.js
2. Add a new field object inside the userFields array:

{
  name: "dateOfBirth",
  label: "Date of Birth",
  type: "date",
  required: true
}

The form UI automatically renders the new field because it is generated dynamically using configuration mapping.

No changes are required in:
- UserForm component
- UserTable component
- API service logic

This ensures minimal code changes and future scalability.

---

## Architecture Overview

- Configuration-driven dynamic form rendering
- Separation of API logic into a service layer
- Modular and reusable components
- Validation handled using react-hook-form
- Clean separation of concerns

---

## Assumptions

- API follows RESTful conventions
- Email must be in valid format
- Phone number must contain numeric characters
- Each user has a unique ID
- JSON-server is used for local development testing

---

## Deployment

The application is deployed using Netlify.

Live URL:
https://storied-meerkat-25fb30.netlify.app/


