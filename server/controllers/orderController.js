const pool = require("../database/db");

const createOrder = async (req, res) => {
  try {
    const fileUrl = req.file ? req.file.filename : null;

    const { name, email, phone, service, budget, description } = req.body;

    const orderId = "NV-" + Math.floor(1000 + Math.random() * 9000);

    const result = await pool.query(
      `
      INSERT INTO orders
      (
        order_id,
        name,
        email,
        phone,
        service,
        budget,
        description,
        file_url,
        status,
        created_at
      )
      VALUES
      ($1,$2,$3,$4,$5,$6,$7,$8,$9,NOW())
      RETURNING *
      `,
      [orderId, name, email, phone, service, budget, description, fileUrl, "Pending"]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("createOrder error:", err);
    res.status(500).json({ error: "Failed to create order" });
  }
};

const getAllOrders = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM orders ORDER BY created_at DESC"
    );
    res.status(200).json(result.rows);
  } catch (err) {
    console.error("getAllOrders error:", err);
    res.status(500).json({ error: "Failed to fetch orders" });
  }
};

const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      "SELECT * FROM orders WHERE order_id = $1",
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Order not found" });
    }
    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error("getOrderById error:", err);
    res.status(500).json({ error: "Failed to fetch order" });
  }
};

const updateOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;

    const result = await pool.query(
      "UPDATE orders SET status = $1, notes = $2 WHERE order_id = $3 RETURNING *",
      [status, notes, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Order not found" });
    }

    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error("updateOrder error:", err);
    res.status(500).json({ error: "Failed to update order" });
  }
};

const deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM orders WHERE order_id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Order not found" });
    }

    res.status(200).json({ message: "Order deleted successfully" });
  } catch (err) {
    console.error("deleteOrder error:", err);
    res.status(500).json({ error: "Failed to delete order" });
  }
};

const getOrderStats = async (req, res) => {
  try {
    const total = await pool.query("SELECT COUNT(*) FROM orders");
    const pending = await pool.query(
      "SELECT COUNT(*) FROM orders WHERE status = 'Pending'"
    );
    const completed = await pool.query(
      "SELECT COUNT(*) FROM orders WHERE status = 'Completed'"
    );
    const services = await pool.query(
      "SELECT service, COUNT(*) as count FROM orders GROUP BY service"
    );

    res.status(200).json({
      total: parseInt(total.rows[0].count),
      pending: parseInt(pending.rows[0].count),
      completed: parseInt(completed.rows[0].count),
      byService: services.rows,
    });
  } catch (err) {
    console.error("getOrderStats error:", err);
    res.status(500).json({ error: "Failed to fetch stats" });
  }
};

module.exports = {
  createOrder,
  getAllOrders,
  getOrderById,
  updateOrder,
  deleteOrder,
  getOrderStats,
};