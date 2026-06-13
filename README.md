# PulseFit - MERN Stack Fitness Tracker (with MET Calculator & Goals)

PulseFit is a premium, full-stack fitness tracking application engineered to record workouts, evaluate health parameters (such as BMI status), calculate calorie burn metrics using MET coefficients, and track fitness goals. The application features a sleek dark glassmorphic design system, custom typography, reactive input controls, responsive layouts, and rich interactive graphs.

---

## Technical Stack & Features

*   **Frontend**: React.js, React Router v6, Axios, Chart.js (`react-chartjs-2`), Lucide React (Icons), Canvas-Confetti (Gains celebration).
*   **Backend**: Node.js, Express.js (REST API, MVC structure), Morgan (Request Logger), CORS, Custom Global Error Handler.
*   **Database**: MongoDB Atlas or Local MongoDB (Mongoose Schema Modeling).
*   **Styling**: Modern CSS variables, Glassmorphism backdrop-filters, Harmonious sports-neon color schemes (cyan, emerald, indigo, rose, amber), smooth transitions, custom scrollbars, and fully responsive layouts.

---

## Key Refactored Features

### 1. Unified Shared Workspace (No Auth)
All authentication gates (Login/Register prompts, token interceptors, and user schema bindings) have been removed. The application opens directly to your fitness metrics dashboard, making it accessible to any client instantly.

### 2. MET-based Calorie Burn Calculator
Metabolic Equivalent of Task (MET) measures energy cost for active body movements. PulseFit calculates active energy expenditure using the formula:
`Calories Burned = (MET * 3.5 * weight_kg / 200) * duration_min`

*   **In Workout Form**: Toggle "Auto-Calculate Calories" inside the workout creator, enter your weight, select the workout type, and watch PulseFit automatically calculate and fill the "Calories Burned" field in real-time.
*   **Standalone Calculator**: Navigate to the **Fitness Tools** tab and toggle the **MET Calorie Burn** sub-tab to instantly estimate energy expenditures for walking, running, swimming, cycling, and more.

### 3. Goal Tracking System
Set and monitor active weekly/monthly goals directly in MongoDB:
*   **Workouts Count Goals**: e.g., Complete a target of 5 sessions this week.
*   **Calories Burned Goals**: e.g., Burn a target of 2500 kcal this week.
*   **Visual Progress bars**: Compiles real-time metrics comparing your rolling logged workouts (last 7 days for weekly, last 30 days for monthly) against your goal targets. It displays custom visual progress bars on both the Goals page and the primary Dashboard cockpit.

---

## Setup & Running Instructions

Follow these instructions to get the backend server and frontend client running in your local workspace.

### Prerequisites
*   [Node.js](https://nodejs.org/) installed (v16.0.0 or higher recommended).
*   [MongoDB](https://www.mongodb.com/) running locally **OR** a [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cloud database.

---

### Step 1: Configure and Start the Backend Server

1. Navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install the backend dependencies:
   ```bash
   npm install
   ```
3. Initialize/verify the parameters in `server/.env`:
   *   `PORT`: The port the API server listens on (default is `5000`).
   *   `MONGO_URI`: The connection string for your database.
       *   **Default local path**: `mongodb://127.0.0.1:27017/fitnesstracker` (Works out-of-the-box if MongoDB is running locally).
4. **Start the API Server**:
   *   For hot-reloading development (recommended):
       ```bash
       npm run dev
       ```
   *You should see logs in the console confirming connection to MongoDB and API listener initialization.*

---

### Step 2: Configure and Start the React Frontend

1. Navigate to the `client` directory:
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
4. Once compiled, open your browser and navigate to the URL:
   *   `http://localhost:5173`

---

## REST API Endpoint Checklist

The following routes are implemented and accessible on the Express server:

| Method | Endpoint | Description | Payload Body (JSON) |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/workouts` | Fetches all workouts sorted by date descending | None |
| **POST** | `/api/workouts` | Adds a new workout log entry | `{ workoutName, workoutType, duration, caloriesBurned, date? }` |
| **PUT** | `/api/workouts/:id` | Modifies an existing workout log | `{ workoutName?, workoutType?, duration?, caloriesBurned?, date? }` |
| **DELETE** | `/api/workouts/:id` | Removes a workout log entry | None |
| **GET** | `/api/goals` | Fetches all fitness goals | None |
| **POST** | `/api/goals` | Registers a new fitness target goal | `{ goalType, targetValue, timeframe?, startDate? }` |
| **PUT** | `/api/goals/:id` | Modifies an existing goal | `{ targetValue?, timeframe?, status? }` |
| **DELETE** | `/api/goals/:id` | Removes a goal entry | None |
| **GET** | `/` | API health check route | None |
