const pool = require("../database/db");

const getRatings = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        id,
        name,
        business_type,
        rating,
        review,
        created_at
      FROM website_ratings
      WHERE is_visible = TRUE
      ORDER BY created_at DESC
      LIMIT 12
    `);

    res.status(200).json(result.rows);
  } catch (error) {
    console.error("getRatings error:", error);
    res.status(500).json({ error: "Failed to fetch ratings" });
  }
};

const createRating = async (req, res) => {
  try {
    const { name, businessType, rating, review } = req.body;
    const parsedRating = Number(rating);

    if (!name || !businessType || !review || !Number.isInteger(parsedRating)) {
      return res.status(400).json({ error: "All rating fields are required" });
    }

    if (parsedRating < 1 || parsedRating > 5) {
      return res.status(400).json({ error: "Rating must be between 1 and 5" });
    }

    const result = await pool.query(
      `
      INSERT INTO website_ratings
      (name, business_type, rating, review)
      VALUES ($1, $2, $3, $4)
      RETURNING id, name, business_type, rating, review, created_at
      `,
      [
        name.trim(),
        businessType.trim(),
        parsedRating,
        review.trim(),
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("createRating error:", error);
    res.status(500).json({ error: "Failed to submit rating" });
  }
};

module.exports = {
  getRatings,
  createRating,
};
