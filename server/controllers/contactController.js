const pool = require("../database/db");

const createBooking = async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    const result = await pool.query(
      `INSERT INTO bookings
      (name,email,phone,message)
      VALUES($1,$2,$3,$4)
      RETURNING *`,
      [name, email, phone, message]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

module.exports = {
  createBooking,
};