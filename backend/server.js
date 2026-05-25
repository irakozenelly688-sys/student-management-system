const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const app = express();

// Middleware (VERY IMPORTANT)
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Backend server is running");
});

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "student_management_system",
});

// Connect DB
db.connect((err) => {
  if (err) {
    console.log("Database connection failed:", err);
  } else {
    console.log("MySQL connected successfully");

    db.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        fullname VARCHAR(100) NOT NULL,
        username VARCHAR(100) NOT NULL,
        email VARCHAR(150) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

db.query(`
      CREATE TABLE IF NOT EXISTS students (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(150) NOT NULL,
        phone VARCHAR(50) NOT NULL,
        course VARCHAR(100) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    db.query(`
      CREATE TABLE IF NOT EXISTS courses (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        code VARCHAR(50) NOT NULL,
        description TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
  }
});


// ====================== REGISTER ======================
app.post("/register", async (req, res) => {
  const { fullname, username, email, password } = req.body;

  if (!fullname || !username || !email || !password) {
    return res.status(400).send({ message: "All fields are required" });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const sql =
      "INSERT INTO users (fullname, username, email, password) VALUES (?, ?, ?, ?)";

    db.query(
      sql,
      [fullname, username, email, hashedPassword],
      (err, result) => {
        if (err) {
          console.log(err);
          return res.status(500).send({ message: "Database error" });
        }

        return res
          .status(201)
          .send({ message: "User registered successfully" });
      }
    );
  } catch (error) {
    return res.status(500).send({ message: "Server error" });
  }
});


// ====================== LOGIN ======================
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).send({ message: "Email and password required" });
  }

  const sql = "SELECT * FROM users WHERE email = ?";

  db.query(sql, [email], async (err, results) => {
    if (err) {
      return res.status(500).send({ message: "Database error" });
    }

    if (results.length === 0) {
      return res.status(401).send({ message: "User not found" });
    }

    const user = results[0];

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).send({ message: "Wrong password" });
    }

    return res.send({
      message: "Login successful",
      user: {
        id: user.id,
        fullname: user.fullname,
        email: user.email,
      },
    });
  });
});

// ====================== STUDENTS ======================
app.get("/students", (req, res) => {
  const sql = "SELECT * FROM students ORDER BY id DESC";

  db.query(sql, (err, results) => {
    if (err) {
      console.log(err);
      return res.status(500).send({ message: "Database error" });
    }

    return res.send(results);
  });
});

app.post("/students", (req, res) => {
  const { name, email, phone, course } = req.body;

  if (!name || !email || !phone || !course) {
    return res.status(400).send({ message: "All fields are required" });
  }

  const sql =
    "INSERT INTO students (name, email, phone, course) VALUES (?, ?, ?, ?)";

  db.query(sql, [name, email, phone, course], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).send({ message: "Database error" });
    }

    return res.status(201).send({
      message: "Student added successfully",
      studentId: result.insertId,
    });
  });
});

// ====================== COURSES ======================
app.get("/courses", (req, res) => {
  const sql = "SELECT * FROM courses ORDER BY id DESC";

  db.query(sql, (err, results) => {
    if (err) {
      console.log(err);
      return res.status(500).send({ message: "Database error" });
    }

    return res.send(results);
  });
});

app.post("/courses", (req, res) => {
  const { name, code, description } = req.body;

  if (!name || !code) {
    return res.status(400).send({ message: "Name and code are required" });
  }

  const sql =
    "INSERT INTO courses (name, code, description) VALUES (?, ?, ?)";

  db.query(sql, [name, code, description], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).send({ message: "Database error" });
    }

    return res.status(201).send({
      message: "Course added successfully",
      courseId: result.insertId,
    });
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
