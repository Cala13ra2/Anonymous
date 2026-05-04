# Anonymous Chat

A simple anonymous chat application where users can send messages to an admin, and the admin can reply privately. Built with Node.js, Express, and Socket.io.

## Features

- Anonymous messaging: Users send messages without any sign-up or personal details
- Admin-only visibility: Only the admin sees user messages
- Private replies: Admin can reply directly to individual users
- Real-time communication

## Installation

1. Clone the repository
2. Run `npm install` to install dependencies

## Running Locally

Run `npm start` to start the server on port 3000.

- **For users**: Open `http://localhost:3000` in a browser to send messages anonymously.
- **For admin**: Open `http://localhost:3000/admin.html` in a browser to view and reply to messages.

## Deployment

This app requires a server that supports WebSockets (e.g., Railway, Render, Heroku). Vercel does not support WebSockets.

### Deploy to Railway (Recommended)

1. Push the code to a GitHub repository.
2. Go to [Railway.app](https://railway.app), sign up/login.
3. Create a new project and connect your GitHub repo.
4. Railway will auto-detect Node.js and deploy.
5. Once deployed, get the URL (e.g., `https://yourproject.up.railway.app`).
6. **Admin access**: Open `https://yourproject.up.railway.app/admin.html` in your browser to manage messages.

### Deploy to Render

1. Push to GitHub.
2. Go to [Render.com](https://render.com), sign up.
3. Create a new Web Service, connect GitHub repo.
4. Set Build Command: `npm install`
5. Set Start Command: `npm start`
6. Deploy.
7. Get the URL.
8. Admin: `https://yourapp.onrender.com/admin.html`

## Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- Express
- Socket.io