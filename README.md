# Patients Tracker - Admin Portal 🩺

A modern, fully responsive Admin Dashboard for managing Patients and their condition. Built as an assignment project using Next.js, Redux Toolkit, and Tailwind CSS.

## 🔗 Live Demo
- **Live URL:** https://patient-tracker-pi.vercel.app/dashboard

## 🔐 Static Credentials (For Testing)
To access the dashboard, use the following credentials on the login page:
- **Email:** `admin@asgarali.com`
- **Password:** `123456`

## ✨ Key Features
- **Authentication & Route Protection:** Client-side authentication using Redux and `AuthGuard`. Unauthenticated users are redirected to `/login`, and authenticated users cannot access `/login` (redirected to `/dashboard`).
- **State Management & Persistence:** Uses Redux Toolkit for state management. All data (auth state and patient list) is automatically persisted to `localStorage`, ensuring data isn't lost on page reload.
- **CRUD Operations:** 
  - Add patients via a validated form.
  - View the list of patients.
  - Delete patient with a smooth, custom confirmation modal.
- **Form Validation:** Strict schema-based validation using `Zod` and `React Hook Form`.
- **Pagination:** The patient list is paginated to show 10 items per page for better UX.
- **Theme Switcher:** Toggle between **Light** and **Blue (Dark)** themes seamlessly. The theme is also saved in `localStorage`.
- **Responsive Design:** Fully responsive layout. On mobile devices, the sidebar hides into a hamburger menu with an overlay backdrop, and the grid layout adjusts automatically.

## 🛠️ Tech Stack
- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS (v4)
- **State Management:** Redux Toolkit & React-Redux
- **Form Handling:** React Hook Form
- **Validation:** Zod + @hookform/resolvers
- **Icons:** Lucide React
- **Utility:** UUID (for generating unique IDs)

## 🚀 Getting Started (Local Setup)

1. **Clone the repository:**
   ```bash
   git clone <your-github-repo-link>
   cd patient-tracker
   ```
2. **Install dependencies:**
    ```bash
    npm install
    ```
3. **Run the development server:**
    ```bash
    npm run dev
    ```
4. **Open in browser:**
    Open http://localhost:3000 with your browser to see the result.
