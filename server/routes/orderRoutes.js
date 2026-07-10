const express = require("express");

const router = express.Router();

const {
  createOrder,
  getAllOrders,
  getOrderById,
  updateOrder,
  deleteOrder,
  getOrderStats,
} = require("../controllers/orderController");

const upload = require("../middleware/upload");

// Public: Create order
router.post(
  "/orders",
  upload.single("file"),
  createOrder
);

// Admin: Get all orders
router.get("/orders", getAllOrders);

// Admin: Get order stats
router.get("/orders/stats/all", getOrderStats);

// Admin: Get order by ID
router.get("/orders/:id", getOrderById);

// Admin: Update order
router.put("/orders/:id", updateOrder);

// Admin: Delete order
router.delete("/orders/:id", deleteOrder);

module.exports = router;