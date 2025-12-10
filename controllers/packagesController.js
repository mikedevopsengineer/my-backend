const pool = require("../db");

exports.getPackages = async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM packages ORDER BY id ASC");
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch packages" });
    }
};

exports.createPackage = async (req, res) => {
    const { name, price, features } = req.body;

    if (!name || !price) {
        return res.status(400).json({ message: "Name and price are required" });
    }

    try {
        const result = await pool.query(
            "INSERT INTO packages (name, price, features) VALUES ($1, $2, $3) RETURNING *",
            [name, price, features]
        );

        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: "Failed to create package" });
    }
};

exports.deletePackage = async (req, res) => {
    const { id } = req.params;

    try {
        await pool.query("DELETE FROM packages WHERE id=$1", [id]);
        res.json({ message: "Package removed successfully" });
    } catch (error) {
        res.status(500).json({ error: "Failed to delete package" });
    }
};
