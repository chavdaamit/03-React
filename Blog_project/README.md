# 📝 Blog Management System

**Live Link:- https://stunning-frangollo-393776.netlify.app/login

A full-stack **Blog Management System** built using React.js, Node.js, Express.js, and MongoDB. This application allows users to register, log in, create blogs, update their profiles, and manage blog content. It also provides an Admin Panel to manage users and their accounts.

## 🚀 Project Overview

The Blog Management System is designed to provide a platform where users can create, publish, view, update, and delete blogs.

It includes secure authentication, role-based authorization, profile management, image uploads, and admin functionalities.

## ✨ Features

### 👤 User Authentication
- User Registration
- User Login and Logout
- JWT Authentication
- Secure Password Management
- Logout from All Devices
- Protected Routes
- Form Validation using Formik and Yup

### 📰 Blog Management
- Create New Blog
- View All Blogs
- Update Existing Blogs
- Delete Blogs
- Blog Categories:
  - Technology
  - Sports
  - Politics
- Upload Blog Images
- Display Blog Author Details

### 👥 User Management
- View User List
- Update User Information
- Delete User Accounts
- Update User Verification Status
- Upload Profile Pictures
- Manage User Profiles

### 🛡️ Admin Panel
- Admin Dashboard
- Manage All Users
- Update User Details
- Delete Users
- Role-Based Access Control

### 🎨 UI Features
- Responsive Design
- Bootstrap Styling
- React Router Navigation
- Dynamic Navbar
- User and Admin Dashboards
- Error and Loading Messages

## 🛠️ Technologies Used

### Frontend
- React.js
- JavaScript
- Bootstrap 5
- React Router DOM
- Axios
- Formik
- Yup
- HTML5
- CSS3

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (JSON Web Token)
- bcrypt
- Multer
- Cloudinary

## 📂 Project Structure

```text
Blog_Management_System/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       │   ├── Footer.jsx
│       │   ├── Navbar.jsx
│       │   └── ProtectedRoute.jsx
│       │
│       ├── context/
│       │   └── AuthContext.jsx
│       │
│       ├── pages/
│       │   ├── auth/
│       │   │   ├── Login.jsx
│       │   │   └── Register.jsx
│       │   │
│       │   ├── admin/
│       │   │   ├── AdminDashboard.jsx
│       │   │   ├── AllUser.jsx
│       │   │   └── UpdateUser.jsx
│       │   │
│       │   ├── blog/
│       │   │   ├── AddBlog.jsx
│       │   │   ├── AllBlog.jsx
│       │   │   └── UpdateBlog.jsx
│       │   │
│       │   └── user/
│       │       ├── UserDashboard.jsx
│       │       └── Profile.jsx
│       │
│       ├── routes/
│       │   └── MainRoutes.jsx
│       │
│       ├── services/
│       │   └── AxiosInstance.js
│       │
│       ├── App.jsx
│       └── main.jsx
│
└── README.md
```

*Note: Adjust the folder structure according to your actual project folders.*

## ⚙️ Installation & Setup

### 1. Clone Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Frontend Setup

```bash
cd client
npm install
```

### 3. Backend Setup

```bash
cd server
npm install
```

### 4. Environment Variables

Create a `.env` file in your backend folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Create a `.env` file in your frontend folder.

```env
VITE_BASE_URL=http://localhost:5000
```

Configure the environment variables according to your backend API routes.

### 5. Run Project

Start Backend:

```bash
npm run dev
```

Start Frontend:

```bash
npm run dev
```

Open your browser:

```text
http://localhost:5173
```

## 🔐 Authentication & Authorization

- JWT-based authentication.
- Protected routes for authenticated users.
- Admin-only routes for administrative operations.
- Automatic token attachment using Axios Interceptors.
- Separate access for Admin and User roles.

## 📌 Application Modules

| Module | Functionality |
|---|---|
| Authentication | Register, Login, Logout |
| User | Dashboard and Profile |
| Blog | Add, View, Update, Delete |
| Admin | Dashboard and User Management |
| Security | JWT and Protected Routes |

## 🎯 Project Objective

The main objective of this project is to develop a full-stack web application and gain practical experience with React.js, Node.js, Express.js, MongoDB, REST APIs, authentication, authorization, CRUD operations, and frontend-backend integration.

