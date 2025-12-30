require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");

const app = express();

// DB
connectDB();


// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
// app.use("/api/users", require("./routes/user.route"));
// app.use("/api/auth", require("./routes/auth.route"));
app.use("/api/mysql/users", require("./routes/userMysql.route"));

// Test
app.get("/", (req, res) => {
  res.send("API is running...");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
