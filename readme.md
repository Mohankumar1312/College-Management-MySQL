# 🎓 Express.js College Management System

A backend application built using **Node.js**, **Express.js**, and **MySQL** that demonstrates a complete College Management System. The application automatically creates the database, creates the required tables, inserts sample records, and performs CRUD (Create, Read, Update, Delete) operations using a single script.

---

## 📖 About the Project

This project demonstrates how to integrate **Express.js** with **MySQL** to build a simple College Management System.

The complete database workflow is implemented in a single file named **`dbCollege.js`**. Running this file automatically performs all database operations, making it easy to understand the complete lifecycle of database management using Node.js.

---

## ✨ Features

- Express.js application setup
- MySQL database connectivity
- Automatic database creation
- Automatic table creation
- Insert sample records
- Retrieve records
- Update existing records
- Delete records
- Complete CRUD operations
- Automatic execution through a single script

---

## 🛠️ Technologies Used

- Node.js
- Express.js
- MySQL
- JavaScript

---

## 📂 Project Structure

```
express-college-management-system/
│── output/
│   └── Output.pdf
│── dbCollege.js
│── package.json
│── package-lock.json
│── README.md
│── .gitignore
```

---

## 🚀 Installation

### Clone the repository

```bash
git clone https://github.com/Mohankumar1312/College-Management-MySQL.git
```

### Navigate to the project directory

```bash
cd express-college-management-system
```

### Install dependencies

```bash
npm install
```

---

## ⚙️ Configure MySQL

Before running the project:

- Ensure MySQL Server is running.
- Update the database connection details in `dbCollege.js` if required.

Example:

```javascript
host: "localhost",
user: "root",
password: "your_password"
```

---

## ▶️ Running the Project

Run the following command:

```bash
node dbCollege.js
```

The application will automatically:

- Connect to MySQL
- Create the College database
- Create the required tables
- Insert sample records
- Retrieve records
- Update records
- Delete records
- Display execution results in the terminal

No additional setup scripts are required.

---

## 📌 Execution Flow

```
Start Application
        │
        ▼
Connect to MySQL
        │
        ▼
Create Database
        │
        ▼
Create Tables
        │
        ▼
Insert Records
        │
        ▼
Read Records
        │
        ▼
Update Records
        │
        ▼
Delete Records
        │
        ▼
Display Results
```

---

## 📄 Output

The **output** folder contains the PDF file showing the execution results generated during the project execution.

---

## 📚 Learning Outcomes

This project demonstrates:

- Express.js fundamentals
- MySQL integration with Node.js
- Database creation using JavaScript
- CRUD operations
- SQL query execution
- Backend application development
- Database automation

---

## 🔮 Future Enhancements

- Student Management Module
- Faculty Management Module
- Course Management
- Attendance System
- Authentication & Authorization
- RESTful API Endpoints
- Frontend Integration (React)

---

## 👨‍💻 Author

**Mohan**

GitHub: https://github.com/Mohankumar1312/College-Management-MySQL.git

---

## 📄 License

This project is intended for learning and educational purposes.