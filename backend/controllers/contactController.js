import pool from "../database/db.js";

export const addContact = async (req, res) => {
    try {
        const { name, phone, email } = req.body;

        const result = await pool.query(
            `INSERT INTO contacts (name, phone, email)
             VALUES ($1, $2, $3)
             RETURNING *`,
            [name, phone, email]
        );

        res.status(201).json({
            success: true,
            data: result.rows[0],
        });

    } catch (e) {
        console.log(e);
        res.status(500).json({
            success: false,
            message: "Error occurred",
        });
    }
};

export const getAllContacts = async (req, res) => {
    try {

        const result = await pool.query(`SELECT * FROM contacts ORDER BY id DESC`);

        res.status(200).json({
            success: true,
            data: result.rows,
        });

    } catch (e) {
        console.log(e);
        res.status(500).json({
            success: false,
            message: "Error occurred",
        });
    }
};
