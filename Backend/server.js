const express = require("express");
const { poolConnect, pool } = require("./db");
const { customEncrypt, customDecrypt } = require("./utils/encryptions.js");
const sql = require("mssql");
const cors = require("cors");

const app = express();
app.use(cors({
  origin: "http://localhost:5173", 
  methods: ["GET", "POST"],
  credentials: true
}));
app.use(express.json());

app.post("/signup", async (req, res) => {
  const { fullName, firstName, lastName, email, password, mobile } = req.body;

  try {
    await poolConnect;

    // 🔍 Check if email already exists
    const checkEmail = await pool.request()
      .input("email", sql.NVarChar, email)
      .query("SELECT id FROM UsersManagement WHERE email=@email");

    if (checkEmail.recordset.length > 0) {
      return res.status(400).json({ error: "This email is already assigned" });
    }

    const username =   `${firstName}.${lastName}`.toLowerCase();
    const salt = Math.random().toString(36).slice(2, 10);
    const passwordHash = customEncrypt(password, salt);

    await pool.request()
      .input("fullName", sql.NVarChar, fullName)
      .input("firstName", sql.NVarChar, firstName)
      .input("lastName", sql.NVarChar, lastName)
      .input("email", sql.NVarChar, email)
      .input("username", sql.NVarChar, username)
      .input("mobile", sql.NVarChar, mobile)
      .input("password_hash", sql.NVarChar, passwordHash)
      .input("salt", sql.NVarChar, salt)
      .query(`
        INSERT INTO UsersManagement (fullName, firstName, lastName, email, username, mobile, password_hash, salt)
        VALUES (@fullName, @firstName, @lastName, @email, @username, @mobile, @password_hash, @salt)
      `);

    res.status(201).json({ message: "User registered successfully", username });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

app.post("/signin", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ error: "All fields are required" });

  try {
    await poolConnect;

    const result = await pool.request()
      .input("email", sql.NVarChar, email)
      .query("SELECT * FROM UsersManagement WHERE email=@email");

    if (result.recordset.length === 0)
      return res.status(401).json({ error: "Invalid username or password" });

    const user = result.recordset[0];
    const hashedInput = customEncrypt(password, user.salt);

    if (hashedInput !== user.password_hash)
      return res.status(401).json({ error: "Invalid username or password" });

    res.json({
      message: "Login successful",
      user: { id: user.id, username: user.username }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});


app.listen(5000, () => console.log("Server running on port 5000"));
