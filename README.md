
# CareerTrack – Job Application Tracker

CareerTrack is a full-stack MERN application designed to help job seekers organize, manage, and monitor their job applications in one place.

The application provides an interactive dashboard, application management, search, status filtering, and persistent database storage.

Developed as part of the Frigga Cloud Software Developer Intern Assessment.

## Features

- Create, view, update, and delete job applications.
- Interactive dashboard with five dynamic summary cards.
- Track applications across four statuses:
  - Applied
  - Interview Scheduled
  - Selected
  - Rejected
- Search applications by company name, job role, or location.
- Filter applications by status.
- Store salary, application date, job links, and notes.
- Required-field validation and centralized backend error handling.
- Persistent data storage using MongoDB Atlas.
- Responsive and user-friendly interface.
- Confirmation before deleting applications.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| API Communication | Axios, REST APIs |
| Icons | Lucide React |
| Development Tools | VS Code, Git, GitHub, Nodemon, ESLint |
| AI Assistance | Frigga Code0 (CodeZero), OpenRouter, ChatGPT |

## Project Architecture

The application follows a modular client-server architecture with separate frontend and backend layers.

```text
React Frontend
      |
      | HTTP Requests (Axios)
      v
Express REST API
      |
      v
Routes and Controllers
      |
      v
Mongoose Model
      |
      v
MongoDB Atlas
```

### Folder Structure

```text
CareerTrack/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── applicationController.js
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── models/
│   │   └── Application.js
│   ├── routes/
│   │   └── applicationRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ApplicationForm.jsx
│   │   │   ├── ApplicationList.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── services/
│   │   │   └── applicationService.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
├── Screenshots/
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js (Node.js 24 was used during development)
- npm
- Git
- MongoDB Atlas account and database connection URI

### 1. Clone the Repository

```bash
git clone https://github.com/gayatrivinchurkar03/CareerTrack.git
cd CareerTrack
```

### 2. Backend Setup

Open a terminal:

```bash
cd backend
npm ci
```

Create a `.env` file inside the backend directory using `.env.example` as a reference.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your own MongoDB Atlas connection URI.

Ensure your current IP address is permitted in the MongoDB Atlas Network Access settings.

Start the backend server:

```bash
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open another terminal from the project root:

```bash
cd frontend
npm ci
npm run dev -- --port 5173 --strictPort
```

Open the application in your browser:

```text
http://localhost:5173
```

Keep both frontend and backend servers running.

Note: On Windows PowerShell, use `npm.cmd` instead of `npm` if script execution is restricted.

## REST API Endpoints

Base URL: `http://localhost:5000/api/applications`

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/applications | Retrieve all applications |
| GET | /api/applications/:id | Retrieve an application by ID |
| POST | /api/applications | Create a new application |
| PUT | /api/applications/:id | Update an existing application |
| DELETE | /api/applications/:id | Delete an application |

### Example Request Body

```json
{
  "companyName": "Infosys",
  "jobRole": "Java Developer",
  "location": "Hyderabad",
  "salary": "4 LPA",
  "applicationDate": "2026-12-17",
  "status": "Applied",
  "jobLink": "",
  "notes": "Resume submitted"
}
```

## Database Model

Each application contains the following fields:

| Field | Type | Validation |
|---|---|---|
| companyName | String | Required |
| jobRole | String | Required |
| location | String | Optional |
| salary | String | Optional |
| applicationDate | Date | Defaults to current date |
| status | String | Restricted to four valid statuses |
| jobLink | String | Optional |
| notes | String | Optional |
| createdAt | Date | Automatically generated |
| updatedAt | Date | Automatically generated |

The Mongoose schema uses string trimming, required-field validation, status enumeration, and automatic timestamps.

## Validation and Error Handling

- Required company name and job role validation.
- Restricted application status values.
- Backend validation during creation and updates.
- Centralized Express error-handling middleware.
- HTTP 400 responses for invalid input and malformed IDs.
- HTTP 404 responses for missing applications or routes.
- HTTP 500 responses for unexpected server errors.
- Frontend feedback for failed API requests.
- Database credentials stored in environment variables and excluded from version control.

## Application Screenshots

### Dashboard

![CareerTrack Dashboard](Screenshots/dashboard.png)

### Add Application

![Add Application](Screenshots/add-application.png)

### Edit Application

![Edit Application](Screenshots/edit-application.png)

### Status Filtering

![Status Filtering](Screenshots/status-filter.png)

The screenshots use sample job application data for demonstration purposes.

## Testing and Verification

Manual functional testing was performed using the React interface and backend API.

| Test Case | Expected Result | Result |
|---|---|---|
| Create application | New application is saved | PASS |
| Read applications | Existing applications are displayed | PASS |
| Database persistence | Data remains after page refresh | PASS |
| Search | Matching applications are displayed | PASS |
| Status filter | Only matching statuses are displayed | PASS |
| Edit application | Updated information is saved | PASS |
| Dashboard update | Summary counts update correctly | PASS |
| Delete application | Selected application is removed | PASS |
| Required-field validation | Empty required fields prevent submission | PASS |
| Backend verification | API returns the expected application records | PASS |

**Manual functional testing result: 10/10 passed.**

### Code Quality and Build Verification

The following commands were executed inside the frontend directory:

```bash
npm run lint
npm run build
```

Results:

- ESLint: Passed with no reported errors.
- Vite production build: Successful.

![Lint and Build Verification](Screenshots/testing.png)

## AI-Assisted Development Experience

Frigga Code0 was used through the CodeZero VS Code extension with OpenRouter during development. ChatGPT also provided implementation guidance, setup assistance, debugging support, and documentation assistance.

AI-generated changes were reviewed, and application behavior was verified through manual testing and build checks.

### Activity 1: Mongoose Schema Development

**Objective:** Create a structured database model for job applications.

**AI contribution:**

- Generated the Application.js Mongoose schema.
- Implemented required and optional fields.
- Added string trimming, status enumeration, default values, and timestamps.

**Verification:** Reviewed the generated schema and verified application creation, editing, and database persistence.

**Outcome:** Successfully integrated the database model into the backend.

Evidence:

- [Code0 Prompt](Screenshots/code0-model-prompt.png)
- [Code0 Response](Screenshots/code0-model-response.png)

### Activity 2: Express CRUD API Routes

**Objective:** Create REST API routes connecting HTTP requests to controller functions.

**AI contribution:**

- Generated applicationRoutes.js using Express Router.
- Connected POST, GET, PUT, and DELETE operations to the corresponding controllers.

**Verification:** Reviewed the route mappings and tested CRUD operations through the application and backend API.

**Outcome:** Successfully integrated the application management endpoints.

Evidence:

- [Code0 Prompt](Screenshots/code0-api-prompt.png)
- [Code0 Response](Screenshots/code0-api-response.png)

### Activity 3: React Dashboard Development

**Objective:** Create a reusable dashboard component with five dynamic summary cards.

**AI contribution:**

- Generated Dashboard.jsx.
- Implemented dynamic application counts and status-specific icons.
- Used reusable card configuration and array mapping.

**Review and correction:** The initial implementation omitted the Applied summary card. Code0 subsequently identified and corrected the omission.

**Verification:** Checked all five dashboard cards and verified that counts updated after application changes.

**Outcome:** Successfully integrated a functional dashboard.

Evidence:

- [Code0 Prompt](Screenshots/code0-dashboard-prompt.png)
- [Code0 Response](Screenshots/code0-dashboard-response.png)

### Activity 4: ESLint Debugging and Code Improvement

**Objective:** Resolve three frontend ESLint errors without disabling lint rules or changing application functionality.

**AI contribution:**

- Removed the unused React import from Dashboard.jsx.
- Refactored initial API fetching in App.jsx.
- Introduced a cleanup guard to prevent stale state updates.
- Suggested lazy state initialization for ApplicationForm.jsx.

**Review and manual correction:** The ApplicationForm.jsx correction was not fully applied by Code0. The remaining effect-based initialization was manually replaced with lazy useState initialization.

**Verification:** ESLint and the production build were executed successfully. Application functionality was subsequently tested.

**Outcome:** All three reported ESLint errors were resolved.

Evidence:

- [Code0 Prompt](Screenshots/code0-debugging-prompt.png)
- [Code0 Response](Screenshots/code0-debugging-response.png)

### Key Learnings from AI-Assisted Development

- Clear, file-specific prompts help constrain AI-generated changes.
- Generated code must be reviewed against the original requirements.
- AI suggestions may contain omissions or incomplete implementations.
- Manual corrections and independent execution checks remain necessary.
- Sensitive environment files and credentials should not be exposed to AI tools or committed to public repositories.

## Challenges and Solutions

| Challenge | Solution |
|---|---|
| MongoDB Atlas DNS resolution issues | Configured DNS servers in the database connection module |
| MongoDB Atlas connectivity | Updated the Atlas IP access list |
| PowerShell npm execution restriction | Used npm.cmd commands |
| React state updates inside effects | Refactored asynchronous fetching and used lazy state initialization |
| Incomplete AI-generated changes | Reviewed and manually corrected the remaining implementation |

## Current Scope and Limitations

- Designed as a local, single-user application.
- Authentication and multi-user access control are not implemented.
- Frontend and backend currently run on local development servers.
- Search and filtering are performed on the frontend.
- Functional testing is manual; an automated test suite is not included.
- Sample database records are not included in the repository.

## Future Enhancements

- User registration and authentication.
- Personalized application tracking.
- Interview reminders and notifications.
- Pagination and server-side filtering.
- Application analytics and charts.
- Automated unit and integration tests.
- Cloud deployment.

## Developer

**Gayatri Vinchurkar**

Computer Science and Engineering Graduate

Full Stack Development

GitHub: [gayatrivinchurkar03](https://github.com/gayatrivinchurkar03)

---

Developed for the Frigga Cloud Software Developer Intern Assessment.
