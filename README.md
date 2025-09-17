# TinyURL Clone - URL Shortener

This project is a simple URL shortener web application clone inspired by TinyURL. It includes both user-facing frontend and an admin dashboard for managing URLs.

---

## Features

- Shorten long URLs into tiny, shareable links.
- Copy shortened URL with one click.
- Paste URL directly from clipboard.
- Admin dashboard with secure login.
- View all shortened URLs with click counts.

---

## Tech Stack

- Frontend: React.js
- Backend: Node.js + Express (assumed)
- Database: MongoDB
- Styling: Inline CSS with JavaScript

---

## Setup Instructions

### Backend

1. Clone or download the backend repo.
2. Install dependencies with `npm install`.
3. Configure environment variables (MongoDB URI, port).
4. Run the server with `node server.js` or `nodemon server.js`.

### Frontend

1. Navigate to `frontend` folder.
2. Install dependencies: `npm install`
3. Start the development server: `npm start`
4. The app will be available at [http://localhost:3000](http://localhost:3000).

---

## Admin Panel

- Access the admin dashboard at `/admin`.
- Login with the admin secret key (default: `admin123`).
- View and manage all shortened URLs.

---

## Future Improvements

- Add user authentication and registration.
- Extend admin features for deleting or editing URLs.
- Add analytics and custom alias support.
- Improve UI/UX and mobile responsiveness.

---

## License

MIT License

---

*Created by Pranjal*