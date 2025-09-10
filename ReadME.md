# Secure Login System

A Node.js-based secure login system that allows users to register, log in, and access a protected dashboard. This project demonstrates basic authentication using JSON storage for user data.

## Features
- User registration with input validation
- User login with authentication checks
- Protected dashboard accessible only to logged-in users
- Simple and clean UI for easy navigation

## Technologies Used
- Node.js - Backend runtime
- Express.js - Server and routing
- JavaScript - Frontend interactivity
- HTML & CSS - Structure and styling
- JSON - Simple user data storage

## Project Structure
```
projectSecureLogin/
│── index.js          # Main server file
│── package.json      # Node.js project dependencies
│── user.json         # Stores registered user data
│── node_modules/     # Installed npm packages
│── public/           # Frontend files
    │── login.html
    │── register.html
    │── dashboard.html
    │── dashboard.css
    │── style.css
    │── app.js
```

## How to Run
1. Clone the repository:  
   ```bash
   git clone <your-repo-link>
   ```
2. Navigate to the project folder:  
   ```bash
   cd projectSecureLogin
   ```
3. Install dependencies:  
   ```bash
   npm install
   ```
4. Start the server:  
   ```bash
   node index.js
   ```
5. Open your browser and visit: `http://localhost:3000`

## Author
**Umang** - [Your GitHub Profile](https://github.com/i-am-umang)
