# Job Application Tracker

A MERN stack web application that helps users organize and track their job applications in one place.

## Features

- Add new job applications.
- View all saved applications.
- Update application details.
- Delete applications.
- Search applications by company name.
- Filter applications by status.
- Track application deadlines.
- Add notes to applications.
- Validate required fields.

## Technology Stack

**Frontend**
- React.js
- Vite
- CSS

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB
- Mongoose

**Tools**
- Git and GitHub
- Visual Studio Code
- Frigga Code0

## Project Structure

```text
job-tracker/
├── client/
│   └── src/
│       ├── App.jsx
│       ├── App.css
│       └── index.css
├── server/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
├── screenshots/
│   └── dashboard.png
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/msr-star/job-application-tracker.git
cd job-application-tracker
```

### 2. Setup the backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Start the backend:

```bash
npm run dev
```

### 3. Setup the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/applications` | Get applications |
| POST | `/api/applications` | Create application |
| PUT | `/api/applications/:id` | Update application |
| DELETE | `/api/applications/:id` | Delete application |

## Testing

The following workflows were manually tested:

- Creating a job application.
- Viewing saved applications.
- Editing application details.
- Deleting applications.
- Searching by company.
- Filtering by application status.
- Checking required-field validation.

## Application Screenshot

![Job Application Tracker Dashboard](screenshots/dashboard.png)

## Known Limitations

- Authentication and user-specific access control are not implemented.
- The application currently uses a single shared application collection.

## AI-Assisted Development

Frigga Code0 was used during development to review code and identify potential issues. Its suggestions were independently checked and documented.

## Author

M SAI SRI ROHIT

GitHub: https://github.com/msr-star