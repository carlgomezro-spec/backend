const pool = require("../config/db");

module.exports = {
    getAllUsers: () => pool.query("SELECT * FROM users"),
    
    getUserById: (id_user) =>
        pool.query("SELECT * FROM users WHERE id_user = $1", [id_user]),
    
    createUser: ({ name, email, password, role, is_logged }) =>
        pool.query(
            "INSERT INTO users (name, email, password, role, is_logged) VALUES ($1,$2,$3,$4,$5) RETURNING *",
            [name, email, password, role, is_logged]
        ),

    deleteUser: (id_user) =>
        pool.query("DELETE FROM users WHERE id_user = $1", [id_user]),
};
