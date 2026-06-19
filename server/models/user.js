const db = require("../config/db");

const createUser = (username, email, password, callback) => {
  db.query(
    "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
    [username, email, password],
    callback
  );
};

const getUserByEmail = (email, callback) => {
  db.query("SELECT * FROM users WHERE email = ?", [email], callback);
};

module.exports = { createUser, getUserByEmail };