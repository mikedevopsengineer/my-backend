const pool = require("../db");

exports.getMessages = async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM contact_messages ORDER BY id DESC");
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch messages" });
    }
};

exports.sendMessage = async (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ message: "All fields required" });
    }

    try {
        const result = await pool.query(
            "INSERT INTO contact_messages (name, email, message) VALUES ($1, $2, $3) RETURNING *",
            [name, email, message]
        );

        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: "Failed to send message" });
    }
};

exports.deleteMessage = async (req, res) => {
    const { id } = req.params;

    try {
        await pool.query("DELETE FROM contact_messages WHERE id=$1", [id]);
        res.json({ message: "Message deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: "Failed to delete message" });
    }
};
