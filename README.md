# FitPlus - MERN Stack Fitness Tracker

FitPlus is a premium, full-stack fitness tracking application engineered to record workouts, evaluate health parameters (such as BMI status), and display rolling analytics. The application features a sleek dark glassmorphic design system, custom typography, reactive input controls, responsive layouts, and rich interactive graphs.

---

## Technical Stack & Features

*   **Frontend**: React.js, React Router v6, Axios, Chart.js (`react-chartjs-2`), Lucide React (Icons), Canvas-Confetti (Gains celebration).
*   **Backend**: Node.js, Express.js (REST API, MVC structure), Morgan (Request Logger), CORS, Custom Global Error Handler.
*   **Database**: MongoDB Atlas or Local MongoDB (Mongoose Schema Modeling).
*   **Styling**: Modern CSS variables, Glassmorphism backdrop-filters, Harmonious sports-neon color schemes (cyan, emerald, indigo, rose, amber), smooth transitions, custom scrollbars, and fully responsive layouts.

---

## Project Structure

```text
/project
├── server/                       # Express Backend
│   ├── config/db.js              # Mongoose MongoDB Connection
│   ├── controllers/              # REST Controller Logic
│   ├── models/Workout.js         # Mongoose Workout Schema
│   ├── routes/workoutRoutes.js   # Route-to-Controller mapping
│   ├── middleware/               # Express error handler middleware
│   ├── server.js                 # App Entrypoint
│   ├── .env                      # Live configs (Git ignored)
│   └── .env.example              # Configuration template
├── client/                       # React Frontend (Vite)
│   ├── src/
│   │   ├── components/           # Navbar, StatsCard, WorkoutCard/Form, BMIGauge
│   │   ├── pages/                # Dashboard, Workouts, Analytics, BMICalculator
│   │   ├── services/api.js       # Axios REST Client configuration
│   │   ├── App.jsx               # App routing coordinator
│   │   ├── index.css             # Unified global design system
│   │   └── main.jsx              # Client compiler script
│   └── package.json              # Frontend modules
└── README.md                     # Documentation (This file)
```

---

## Setup & Running Instructions

Follow these step-by-step instructions to get the backend server and frontend client running in your local workspace.

### Prerequisites
*   [Node.js](https://nodejs.org/) installed (v16.0.0 or higher recommended).
*   [MongoDB](https://www.mongodb.com/) installed locally **OR** a [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account.

---

### Step 1: Configure the Backend Server

1. Open a terminal and navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install the backend dependencies:
   ```bash
   npm install
   ```
3. Initialize the environment variables. You will find a file named `.env` already initialized for you. If you need to make changes, copy the template and edit it:
   ```bash
   cp .env.example .env
   ```
4. Verify the parameters in `.env`:
   *   `PORT`: The port the Express API server listens on (default is `5000`).
   *   `MONGO_URI`: The connection string for your database.
       *   **Default local path**: `mongodb://127.0.0.1:27017/fitnesstracker` (Works out-of-the-box if MongoDB is running locally).
       *   **Atlas Cloud path**: See **MongoDB Atlas Setup Guide** below to connect to a cloud database.
   *   `NODE_ENV`: Set to `development` or `production`.

5. **Start the API Server**:
   *   For production:
       ```bash
       npm start
       ```
   *   For hot-reloading development (recommended):
       ```bash
       npm run dev
       ```
   *You should see logs in the console confirming connection to MongoDB and API listener initialization.*

---

### Step 2: Configure and Start the React Frontend

1. Open a new, separate terminal and navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install the client packages:
   ```bash
   npm install
   ```
3. **Start the Frontend Development Server**:
   ```bash
   npm run dev
   ```
4. Once compiled, open your browser and navigate to the logged URL:
   *   `http://localhost:5173`

---

## MongoDB Atlas Setup Guide

To use MongoDB Atlas in the cloud instead of a local database:
1. Log in to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a free shared cluster (M0) in a region of your choice.
3. Under **Network Access**, allow access from your current IP address (or `0.0.0.0/0` to allow access from anywhere during testing).
4. Under **Database Access**, create a database user with read/write privileges (choose Username and Password).
5. Navigate to your cluster home panel, click **Connect**, select **Drivers**, and copy the **Connection String**.
6. Replace the `MONGO_URI` value in `server/.env` with your string, inserting your username and password:
   ```text
   MONGO_URI=mongodb+srv://your_username:your_password@cluster0.abcde.mongodb.net/fitnesstracker?retryWrites=true&w=majority
   ```
7. Restart the backend API server. It will automatically connect to your cloud database!

---

## REST API Endpoint Checklist

The following routes are implemented and accessible on the Express server:

| Method | Endpoint | Description | Payload Body (JSON) |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/workouts` | Fetches all workouts sorted by date descending | None |
| **POST** | `/api/workouts` | Adds a new workout log entry | `{ workoutName, workoutType, duration, caloriesBurned, date? }` |
| **PUT** | `/api/workouts/:id` | Modifies an existing workout log | `{ workoutName?, workoutType?, duration?, caloriesBurned?, date? }` |
| **DELETE** | `/api/workouts/:id` | Removes a workout log entry | None |
| **GET** | `/` | API health check route | None |

---

## Features Walkthrough

### 1. Dashboard Page (`/`)
*   Provides modular summary cards calculating:
    *   **Workouts Completed**: Total number of logs.
    *   **Calories Burned**: Total cumulative energy output.
    *   **Avg. Session Duration**: Average training session length in minutes.
    *   **Active Workout Days**: Number of unique dates on which workouts were registered.
*   Displays the **3 most recent activities** logged.
*   Displays a **Health Snapshot** widget showing your latest calculated BMI score and category, with a direct link to re-evaluate.

### 2. Workout Manager Page (`/workouts`)
*   Maintains a searchable list of logged workouts, complete with quick search matching and select categorization filters (e.g. Cardio, Strength, HIIT, Yoga, Swimming, etc.).
*   Clicking **Add Workout Log** displays a modal overlay with automatic client-side form validations.
*   Saving a new workout successfully triggers a **colorful confetti splash** rewarding your consistency!
*   Includes buttons to dynamically edit details or delete records from the database.

### 3. Progress Analytics Page (`/analytics`)
*   Integrates **Chart.js** displaying two beautiful progress graphs:
    1.  **Weekly Calories Burned**: A gradient-filled area line chart summarizing active energy outputs over a rolling 7-day calendar slot.
    2.  **Monthly Workout Counts**: A bar chart demonstrating training volume across the calendar months of the current year.
*   Includes analytical tags computing **Weekly Cumulative Output**, **Peak Calorie Burn**, and the year's **Most Active Month**.

### 4. BMI Calculator Page (`/bmi`)
*   Equipped with a toggle unit system supporting **Metric Units** (cm/kg) and **Imperial Units** (inches/lbs).
*   Validates parameters and calculates BMI.
*   Displays an interactive **BMI Speed-Gauge** showing exact category brackets:
    *   `Underweight` (< 18.5) - Blue Pin
    *   `Normal Weight` (18.5 - 24.9) - Emerald Pin
    *   `Overweight` (25 - 29.9) - Amber Pin
    *   `Obese` (>= 30) - Rose Pin
*   Yields detailed, curated lifestyle advice including workout variations, meal tips, and recovery habits tailored directly to your score category.
*   Saves parameters automatically to local storage to seamlessly populate your Dashboard!
