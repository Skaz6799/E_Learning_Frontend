# LearnEase Pro / PERFECT LEARN — Frontend

MERN Stack Capstone E-Learning Management System built with **React 18**, **Vite**, **Tailwind CSS**, and **React Router v6**, fully integrated with the Express/MongoDB backend.

---

## ✨ Features & Capstone Deliverables

| Deliverable | Description |
|---|---|
| **1. Admin Course Management** | Add and update courses with curriculum chapters, category, level, and price (matches slide 12). |
| **2. Admin Faculty & Learner Views** | View complete details of faculties and students, toggle account status (active/inactive). |
| **3. Full Course Details** | Faculties and learners can inspect all published curriculum, module descriptions, and resources. |
| **4. Course Access Requests** | Learners can browse available courses and request access (matches slide 13 table: `SrNo \| CourseName \| Request`). |
| **5. Faculty Course & Lesson Management** | Faculty portal to create courses, upload video lectures, presentations, and documents. |
| **6. Course Feedback & Ratings** | Interactive 5-star rating system with student comments and average rating calculations. |
| **7. Collaborative Group Chat** | Real-time discussion forum for students and instructors across courses and general community. |
| **8. Interactive Quizzes & Assessments** | Faculty quiz builder with multiple-choice questions, instant student attempt evaluation, and scoring. |
| **9. Authentication & Role-Based Access** | Secure JWT authentication with role selector (`Admin`, `Faculty`, `Student`) matching slide 11. |

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (v18+)
- Backend running on `http://localhost:5000`

### 2. Install Dependencies
```bash
cd E_Learning_Frontend
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
The application will launch on `http://localhost:5173`.

### 4. Build for Production
```bash
npm run build
npm run preview
```

---

## 🔑 Default Credentials

- **Admin Account**:
  - Email: `admin@learneasepro.com`
  - Password: `admin@123456`
  - TypeOfUser: `Admin`

- **Faculty / Student Accounts**:
  - You can register new Faculty or Student accounts anytime from the **SignUp** page (`/register`).
