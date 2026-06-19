const User = require("../models/user");

exports.getUsers = (req, res) => {
    User.getAllUsers((err, results) => {
        if (err) return res.status(500).json({ error: err });
        res.json({
            success:true,
            results
        });
    });
};

exports.addUser = (req, res) => {
    console.log(req.body)
    User.createUser(req.body, (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: "User added successfully",result });
    });
};