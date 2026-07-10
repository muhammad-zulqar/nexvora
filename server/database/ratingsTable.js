const pool = require("./db");

const createRatingsTable = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS website_ratings (
      id SERIAL PRIMARY KEY,
      name VARCHAR(120) NOT NULL,
      business_type VARCHAR(160) NOT NULL,
      rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
      review TEXT NOT NULL,
      is_visible BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );
  `);
};

module.exports = createRatingsTable;
