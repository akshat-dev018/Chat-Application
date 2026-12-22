# Talkative — Real-Time Chat Application

A full-stack real-time chat application built with the **MERN stack** (MongoDB, Express, React, Node.js), **Socket.IO**, **Tailwind CSS + DaisyUI**, **Zustand**, and **Cloudinary**.

---

## Features

- **Authentication & Sessions**
  - Sign up, log in, and log out with hashed passwords (`bcryptjs`) and **JWT stored in HTTP-only cookies**.
  - Automatic session verification on reload (`GET /api/auth/check`) and protected routes.
  - Client-side form validation and loading states to prevent duplicate submissions.
- **Real-Time Messaging (Socket.IO + MongoDB)**
  - Instant 1-to-1 messaging with full persistence in MongoDB.
  - Send **text messages** and **image attachments** (uploaded to Cloudinary, up to `10mb` JSON payload).
  - Multi-tab support using Socket.IO user rooms (`socket.join(userId)`), so messages arrive in every open tab of the recipient.
  - Message timestamps, auto-scroll to the latest message, loading skeletons, manual reload button, and active chat restoration across page reloads.
- **Online / Offline Presence**
  - Real-time online/offline status broadcast via Socket.IO (`getOnlineUsers`) with multi-tab tracking.
  - Green dot indicator for online users, gray dot for offline users, `Online` / `Last seen ...` status in the chat header, and a live online count.
  - `Show online only` filter toggle in the sidebar, plus `isOnline` / `lastSeen` persisted in MongoDB (with a 30-second REST heartbeat fallback).
- **Live Typing Indicator**
  - Real-time `typing` and `stopTyping` events over Socket.IO.
  - Shows `Typing...` in the chat header and an animated typing bubble in the conversation; automatically clears after 1.5s of inactivity, on send, when clearing the input, or when switching chats.
- **Contact Search**
  - Search users in the sidebar by **full name** or **email**, with clear button and empty states (`No matching users`, `No online users`, `No contacts yet`).
- **Profile Management**
  - View account details (`fullName`, `email`, member since date, status) and upload/update your profile avatar via Cloudinary.
- **Themes (32 DaisyUI Themes)**
  - Quick theme switcher **dropdown in the navbar** (with color swatches; closes automatically when selecting a theme, clicking outside, or pressing `Escape`).
  - Full **Settings page** (`/settings`) with all 32 themes and a live chat preview.
  - Selected theme persists in `localStorage` (`chat-theme`, default: `coffee`).

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, Vite 8, Tailwind CSS 4, DaisyUI 5, Zustand 5, React Router 7, Axios, Socket.IO Client 4, `lucide-react`, `react-hot-toast` |
| **Backend** | Node.js (ESM), Express 5, Socket.IO 4, MongoDB, Mongoose 9, JWT, `bcryptjs`, `cookie-parser`, `cors`, Cloudinary 2, `dotenv`, `nodemon` |

---

## Project Structure

```text
Chat-Application/
├── backend/
│   ├── src/
│   │   ├── app/
│   │   │   └── app.js                # Express middleware, CORS, and route mounting
│   │   ├── controllers/
│   │   │   ├── auth.controller.js    # signup, login, logout, checkAuth, updateProfile, heartbeat
│   │   │   └── message.controller.js # getUsersForSidebar, getMessages, sendMessages
│   │   ├── lib/
│   │   │   ├── cloudinary.js         # Cloudinary SDK config
│   │   │   ├── db.js                 # MongoDB connection
│   │   │   └── socket.js             # Socket.IO server, presence map, typing events
│   │   ├── middleware/
│   │   │   └── auth.middleware.js    # JWT cookie verification (protectRoute)
│   │   ├── models/
│   │   │   ├── message.model.js      # Message schema (senderId, receiverId, text, image)
│   │   │   └── user.model.js         # User schema (email, fullName, password, profilePic, isOnline, lastSeen)
│   │   ├── routes/
│   │   │   ├── auth.routes.js        # /api/auth routes
│   │   │   └── message.routes.js     # /api/messages routes
│   │   ├── utils/
│   │   │   └── utils.js              # JWT generation & cookie settings
│   │   └── server.js                 # Entry point (starts HTTP + Socket.IO server)
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── skeletons/            # Loading skeletons for sidebar and messages
│   │   │   ├── AuthImagePattern.jsx  # Decorative pattern on auth pages
│   │   │   ├── ChatContainer.jsx     # Message list, real-time subscriptions, typing bubble
│   │   │   ├── ChatHeader.jsx        # Selected user info, presence, reload & close buttons
│   │   │   ├── MessageInput.jsx      # Text & image input with typing emission
│   │   │   ├── Navbar.jsx            # Brand bar, theme dropdown, navigation links
│   │   │   ├── NoChatSelected.jsx    # Empty chat state
│   │   │   └── Sidebar.jsx           # Search, online filter, contact list
│   │   ├── constants/
│   │   │   └── index.js              # List of 32 DaisyUI themes
│   │   ├── lib/
│   │   │   ├── axios.js              # Pre-configured Axios instance (withCredentials)
│   │   │   └── utils.js              # formatMessageTime, formatLastSeen, DEFAULT_AVATAR
│   │   ├── pages/
│   │   │   ├── Homepage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── ProfilePage.jsx
│   │   │   ├── SettingsPage.jsx
│   │   │   └── SignupPage.jsx
│   │   ├── store/
│   │   │   ├── useAuthAtore.js       # Auth state, Socket.IO lifecycle, onlineUsers
│   │   │   ├── useChatStore.js       # Users, messages, selectedUser, typing state
│   │   │   └── useThemeStore.js      # DaisyUI theme state & persistence
│   │   ├── App.jsx                   # Routes, auth check, theme sync, heartbeat polling
│   │   ├── index.css                 # Tailwind CSS + DaisyUI plugin (themes: all)
│   │   └── main.jsx                  # React entry point
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── .gitignore
└── README.md
```

---

## Prerequisites

Before you begin, make sure you have:

- **Node.js** (v18+ recommended; includes `npm`)
- **MongoDB** database (local MongoDB or [MongoDB Atlas](https://www.mongodb.com/atlas))
- **Cloudinary** account (for profile picture and chat image uploads)
- **Git**

---

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/akshat-dev018/Chat-Application.git
cd Chat-Application
```

### 2. Configure the backend

Install dependencies:

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/`:

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret_key
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
NODE_ENV=development
```

> **Important:** Keep `NODE_ENV=development` when running locally over `http://localhost`. Cookies are set with `secure: process.env.NODE_ENV !== "development"`, so omitting it prevents browsers from saving the `jwt` cookie on plain HTTP.

Start the backend server:

```bash
npm run dev
```

The backend runs on `http://localhost:5001`. For running without `nodemon`, use:

```bash
node src/server.js
```

### 3. Configure the frontend

Open a new terminal from the repository root:

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` and connects to `http://localhost:5001` (API base URL: `http://localhost:5001/api`).

### 4. Test real-time features

1. Open `http://localhost:5173` in a normal browser window and create **User A**.
2. Open an **incognito window** (or a second browser) at `http://localhost:5173` and create **User B**.
3. You should see each other in the **Contacts** sidebar with a **green dot (`Online`)**.
4. Select a contact to start chatting — messages, images, and **`Typing...`** indicators sync in real time.

---

## Available Scripts

### Backend (`backend/`)
| Command | Description |
| --- | --- |
| `npm run dev` | Start the backend with `nodemon` auto-reload (`src/server.js`) |
| `node src/server.js` | Run the backend directly with Node.js |

### Frontend (`frontend/`)
| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server on `http://localhost:5173` |
| `npm run build` | Build the production bundle into `frontend/dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the frontend source |

---

## API Reference

Base URL (development): `http://localhost:5001/api`

### Auth (`/api/auth`)

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/signup` | Public | Register a new user (`fullName`, `email`, `password`), sets `jwt` cookie |
| `POST` | `/api/auth/login` | Public | Authenticate user (`email`, `password`), sets `jwt` cookie |
| `POST` | `/api/auth/logout` | Public | Mark user offline and clear `jwt` cookie |
| `GET` | `/api/auth/check` | Protected | Return current authenticated user and refresh online status |
| `PUT` | `/api/auth/update-profile` | Protected | Upload base64 `profilePic` to Cloudinary and update user |
| `POST` | `/api/auth/heartbeat` | Protected | Refresh `isOnline: true` and `lastSeen` timestamp |

### Messages (`/api/messages`)

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/messages/users` | Protected | Fetch all other users (excluding passwords) with presence data |
| `GET` | `/api/messages/:id` | Protected | Fetch conversation history with user `:id` |
| `POST` | `/api/messages/send/:id` | Protected | Send a message (`text` and/or base64 `image`) to user `:id` |

> Protected endpoints require the `jwt` HTTP-only cookie set by `/signup` or `/login` (`withCredentials: true`).

---

## Socket.IO Events

The client connects to `http://localhost:5001` with `query: { userId: authUser._id }` and `withCredentials: true`.

| Event | Direction | Payload | Purpose |
| --- | --- | --- | --- |
| `getOnlineUsers` | Server → All clients | `string[]` (user IDs) | Broadcast currently connected users |
| `newMessage` | Server → Receiver room | `Message` object | Deliver a newly saved message in real time |
| `typing` | Client → Server → Receiver | `{ receiverId }` → `{ senderId }` | Notify recipient that sender is typing |
| `stopTyping` | Client → Server → Receiver | `{ receiverId }` → `{ senderId }` | Clear typing indicator for recipient |

---

## Troubleshooting

- **Auth cookie not persisting / `401 Unauthorized` after login**
  - Verify `NODE_ENV=development` is set in `backend/.env` when running locally over HTTP.
  - Ensure the frontend is served from `http://localhost:5173` (matches the backend CORS allowlist in `backend/src/app/app.js` and `backend/src/lib/socket.js`).
- **MongoDB connection failed**
  - Double-check `MONGO_URI` in `backend/.env` and make sure your IP address is allowed in MongoDB Atlas Network Access (or local `mongod` is running).
- **Images fail to upload or send**
  - Verify `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` are set accurately in `backend/.env`.
  - Large images must stay under the `10mb` JSON request limit (configured in `backend/src/app/app.js`).
- **`400 Bad Request` on signup**
  - Ensure all fields are filled, the password is at least 6 characters, and the email is not already registered in MongoDB.

---

## License

ISC
