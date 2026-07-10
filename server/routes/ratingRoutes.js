const express = require("express");

const router = express.Router();

const {
  getRatings,
  createRating,
} = require("../controllers/ratingController");

router.get("/ratings", getRatings);
router.post("/ratings", createRating);

module.exports = router;
