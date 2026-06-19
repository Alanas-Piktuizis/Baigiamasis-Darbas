const db = require("../config/db");

const getAll = (callback) => {
  db.query("SELECT * FROM events", callback);
};

const create = (data, callback) => {
  db.query(
    `INSERT INTO events 
    (title, date, description, address, image, categories_category_id, user_user_id)
    VALUES (?, ?, ?, ?, ?, ?, ?)`,
    data,
    callback
  );
};

module.exports = { getAll, create };