# Super Simple Group Live Chat

A minimal real-time group chat web application built with Node.js, Express, and Socket.IO. Messages sent from any connected browser tab are broadcast immediately to everyone in the room.

## Features

- **Real-time messaging**: Broadcasts chat messages to all connected clients via WebSockets (Socket.IO).
- **Sender distinction**: Highlights messages sent from your current tab separately from other participants.
- **Zero-database simplicity**: Single HTML client and lightweight Express server.

> **Note:** Messages are not persisted—refreshing the page clears chat history, and there is no authentication or room separation.

## Tech Stack

- Node.js
- [Express](https://expressjs.com/)
- [Socket.IO](https://socket.io/)
- Vanilla HTML, CSS, and JavaScript

## Run Locally

Requires Node.js installed.

```bash
npm install
npm start
```

Open `http://localhost:3000` in two or more browser tabs to test real-time group messaging.

## Project Structure

```text
.
├── server.js           # Express server and Socket.IO event handler
├── index.html          # Single-page chat interface and client script
├── package.json        # Project metadata and dependencies
└── package-lock.json   # Locked dependency versions
```

## License

[MIT](LICENSE)
