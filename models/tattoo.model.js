const pool = require("../config/db");

module.exports = {
    getAllTattoos: () => pool.query("SELECT * FROM tattoos"),

    getTattooById: (id_tattoo) =>
        pool.query("SELECT * FROM tattoos WHERE id_tattoo = $1", [id_tattoo]),

    createTattoo: ({ name, description, image }) =>
        pool.query(
            "INSERT INTO tattoos (name, description, image) VALUES ($1,$2,$3) RETURNING *",
            [name, description, image]
        ),

    deleteTattoo: (id_tattoo) =>
        pool.query("DELETE FROM tattoos WHERE id_tattoo = $1", [id_tattoo]),
};
