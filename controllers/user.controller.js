const User = require("../models/user.model");

exports.getUsers = async (req, res) => {
    try {
        const result = await User.getAllUsers();
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.createUser = async (req, res) => {
    try {
        const result = await User.createUser(req.body);
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
