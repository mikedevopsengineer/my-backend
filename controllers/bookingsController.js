const pool = require("../db");

exports.getBookings = async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM bookings ORDER BY id DESC");
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch bookings" });
    }
};

exports.createBooking = async (req, res) => {
    const {
        parent_name,
        student_name,
        subject,
        level,
        phone,
        location
    } = req.body;

    if (!parent_name || !student_name || !subject || !phone) {
        return res.status(400).json({ message: "Required fields missing" });
    }

    try {
        const result = await pool.query(
            `INSERT INTO bookings 
            (parent_name, student_name, subject, level, phone, location)
            VALUES ($1, $2, $3, $4, $5, $6) 
            RETURNING *`,
            [parent_name, student_name, subject, level, phone, location]
        );

        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: "Failed to create booking" });
    }
};

exports.deleteBooking = async (req, res) => {
    const { id } = req.params;

    try {
        await pool.query("DELETE FROM bookings WHERE id=$1", [id]);
        res.json({ message: "Booking removed successfully" });
    } catch (error) {
        res.status(500).json({ error: "Failed to delete booking" });
    }
};
