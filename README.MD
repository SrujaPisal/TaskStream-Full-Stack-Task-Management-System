# TaskStream: Full-Stack Task Management System

A robust, minimalist Task Management System featuring a **FastAPI** backend, a **React.js** frontend, and **MySQL** for persistent storage. This project demonstrates RESTful API design, optimized database operations, and dynamic UI updates.

---

## 🚀 Features

- ✅ **Full CRUD Functionality**
  - Create new tasks
  - Read all tasks
  - Update task completion status
  - Delete tasks instantly

- 🔍 **Real-Time Search & Filter**
  - Debounced search functionality
  - Dynamically filters tasks by title
  - Optimized API requests for better performance

- 🎯 **Priority Management**
  - Assign task priorities:
    - High
    - Medium
    - Low
  - Visual priority indicators with color coding

- 📌 **Smart Task Sorting**
  - Active tasks appear first
  - Completed tasks automatically move to the bottom
  - Tasks sorted based on recency and priority

- ⚡ **Optimized Backend**
  - RESTful API architecture using FastAPI
  - SQLAlchemy ORM integration
  - Efficient MySQL indexing for faster retrieval

- 🎨 **Minimalist UI**
  - Responsive and clean interface
  - Tech-inspired custom styling
  - Dynamic UI updates without page reloads

---

# 🛠️ Tech Stack

## Frontend
- React.js
- Axios
- CSS3

## Backend
- FastAPI
- SQLAlchemy
- Uvicorn

## Database
- MySQL

---

# 📂 Project Structure

```text
task-manager/
│
├── backend/
│   ├── main.py              # FastAPI routes and business logic
│   ├── models.py            # SQLAlchemy models
│   ├── database.py          # Database configuration
│   ├── requirements.txt     # Backend dependencies
│   └── venv/                # Virtual environment
│
└── frontend/
    ├── src/
    │   ├── App.js           # Main React component
    │   ├── App.css          # Custom styling
    │   └── index.js         # React entry point
    │
    ├── public/
    └── package.json         # Frontend dependencies
```

---

# ⚙️ Installation & Setup

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/task-manager.git
cd task-manager
```

---

# 🗄️ Database Setup

Open MySQL Workbench or terminal and create the database:

```sql
CREATE DATABASE task_db;
```

---

# 🔧 Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

## Install Dependencies

```bash
pip install fastapi uvicorn sqlalchemy pymysql cryptography
```

Or using requirements file:

```bash
pip install -r requirements.txt
```

## Configure Database

Open `database.py` and update the database URL:

```python
SQLALCHEMY_DATABASE_URL = "mysql+pymysql://username:password@localhost/task_db"
```

Replace:
- `username` → Your MySQL username
- `password` → Your MySQL password

---

## Start Backend Server

```bash
uvicorn main:app --reload
```

Backend will run on:

```text
http://127.0.0.1:8000
```

---

# 💻 Frontend Setup

Open a new terminal and navigate to frontend:

```bash
cd frontend
```

## Install Dependencies

```bash
npm install
npm install axios
```

---

## Start React Application

```bash
npm start
```

Frontend will run on:

```text
http://localhost:3000
```

---

# 🔗 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/tasks` | Fetch all tasks |
| POST | `/tasks` | Create a new task |
| PUT | `/tasks/{id}` | Update task status |
| DELETE | `/tasks/{id}` | Delete a task |

---

# 🧠 Key Functionalities

## Task Creation
Users can create tasks with:
- Title
- Description
- Priority Level

## Task Completion Toggle
Tasks can be marked as completed/incomplete dynamically.

## Search Optimization
Debounced search reduces unnecessary API calls and improves responsiveness.

## Dynamic Sorting Logic
- Pending tasks stay on top
- Completed tasks move below automatically
- Priority-aware ordering

---

# 🔒 Security & Optimization

## CORS Middleware
Configured to securely allow communication between:
- React Frontend → Port `3000`
- FastAPI Backend → Port `8000`

## Database Optimization
- Indexed task IDs
- Optimized query handling using SQLAlchemy ORM

## Automatic Table Creation
SQLAlchemy automatically creates database tables during first execution using:

```python
Base.metadata.create_all(bind=engine)
```

## Debounced API Calls
Frontend search is debounced by `300ms` to reduce server load.

---

# 📸 Future Improvements

- User Authentication (JWT)
- Dark Mode Support
- Task Categories & Tags
- Due Dates & Notifications
- Drag-and-Drop Task Organization
- Docker Deployment
- Pagination & Lazy Loading

---

# 👩‍💻 Author

Developed by **Sruja Pisal**

- FastAPI Backend Development
- React Frontend Development
- MySQL Database Integration
- REST API Design
- Dynamic UI & State Management
