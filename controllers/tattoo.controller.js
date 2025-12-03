const Tattoo = require("../models/tattoo.model");

exports.getTattoos = async (req, res) => {
    try {
        const result = await Tattoo.getAllTattoos();
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.createTattoo = async (req, res) => {
    try {
        const result = await Tattoo.createTattoo(req.body);
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
