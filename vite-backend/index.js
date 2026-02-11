// const express = require('express')
// const mysql = require('mysql2')
// const cors = require('cors')
// const bcrypt = require('bcryptjs')
// const jwt = require('jsonwebtoken')
import express from "express";
import mysql from "mysql2";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 5000;
const JWT_SECERET = "rahasia_negara"

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "vitedb",
});

db.connect((err) => {
  if (err) {
    console.error("Error connecting to DB: ", err);
  } else {
    console.log("connected to DB");
  }
});

const verifyToken = (req, res, next) => {
  const authHeader = req.headers["authorization"]
  const token = authHeader && authHeader.split(" ")[1]

  if(!token) {
    return res.status(401).json({message: "Access denied!!"})
  }

  jwt.verify(token, JWT_SECERET, (err, decoded) => {
    if(err){
      return res.status(403).json({message: "Invalid token!"})
    }
    req.user = decoded
    next()
  })
}

app.post("/register", async (req, res) => {
  // Ambil data dari body
  const { email, name, password } = req.body;

  try {
    const checkQuery = "SELECT * FROM users WHERE email = ?";

    db.query(checkQuery, [email], async (err, result) => {
      if (err) return res.status(500).json({ error: err.message });

      if (result.length > 0)
        return res.status(400).json({ message: "Email sudah terdaftar!" });

      const hashedPassword = await bcrypt.hash(password, 10);

      const insertQuery = "INSERT INTO users (name, email, password) VALUES (?,?,?)";

      db.query(insertQuery, [name, email, hashedPassword], (err, result) => {
        if (err) return res.status(500).json({ error: err.message }); // <--- PERBAIKAN UTAMA

        return res.status(201).json({ message: "Registrasi berhasil!" }); // <--- PERBAIKAN UTAMA
      });
    });
  } catch (err) {
    res.status(500).json({ error: "Server error!" });
  }
});

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email = ?";
  db.query(sql, [email], async (err, data) => {
    if (err) return res.status(500).json({ error: "Error logging in!" });

    if (data.length === 0)
      return res.status(404).json({ message: "Error user not found!" });

    const isMatch = await bcrypt.compare(password, data[0].password);

    if (!isMatch) return res.status(401).json({ message: "Password salah!" });

    const token = jwt.sign({ id: data[0].id }, "rahasia_negara", {
      expiresIn: "1h",
    });

    res.json({
      message: "Login berhasil!",
      token: token,
      user: {
        id: data[0].id,
        name: data[0].name,
        email: data[0].email,
      },
    });
  });
});

app.get("/dashboard", verifyToken, (req, res) => {
  const userId = req.user.id;

  const sql = "SELECT id, name, email FROM users WHERE id = ?";

  db.query(sql, [userId], (err, data) => {
    if (err) return res.status(500).json({ message: "Database Error" });
    
    if (data.length === 0) return res.status(404).json({ message: "User tidak ditemukan" });

    res.json({ 
      message: `Berhasil memuat data user`,
      user: data[0], // {id, name, email}
      secretData: "We see things they'll never see"
    });
  });
});


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
