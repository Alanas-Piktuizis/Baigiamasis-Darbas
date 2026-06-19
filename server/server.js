const cors = require("cors");
const express = require("express");
const app = express();

require("dotenv").config();


app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/events", require("./routes/eventsRoutes"));

const db = require("./config/db");

db.query("SELECT 1", (err) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }

  app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
  });
});