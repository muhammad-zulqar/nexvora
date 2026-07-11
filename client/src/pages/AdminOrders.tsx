import React, { useState, useEffect } from "react";
import axios from "axios";

interface Order {
  order_id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  description: string;
  file_url: string | null;
  status: string;
  notes: string | null;
  created_at: string;
}

interface Stats {
  total: number;
  pending: number;
  completed: number;
  byService: { service: string; count: string }[];
}

const AdminOrders: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editStatus, setEditStatus] = useState("");
  const [editNotes, setEditNotes] = useState("");

  useEffect(() => {
    fetchOrders();
    fetchStats();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await axios.get("https://nexvora-h2qo.onrender.com/api/orders");
      setOrders(response.data);
    } catch (err) {
      console.error("Error fetching orders:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await axios.get("https://nexvora-h2qo.onrender.com/api/orders/stats/all");
      setStats(response.data);
    } catch (err) {
      console.error("Error fetching stats:", err);
    }
  };

  const handleDelete = async (orderId: string) => {
    if (window.confirm("Are you sure?")) {
      try {
        await axios.delete(`https://nexvora-h2qo.onrender.com/api/orders/${orderId}`);
        setOrders(orders.filter((o) => o.order_id !== orderId));
      } catch (err) {
        console.error("Error deleting order:", err);
      }
    }
  };

  const handleEdit = (order: Order) => {
    setEditingId(order.order_id);
    setEditStatus(order.status);
    setEditNotes(order.notes || "");
  };

  const handleSaveEdit = async (orderId: string) => {
    try {
      await axios.put(`https://nexvora-h2qo.onrender.com/api/orders/${orderId}`, {
        status: editStatus,
        notes: editNotes,
      });
      setOrders(
        orders.map((o) =>
          o.order_id === orderId ? { ...o, status: editStatus, notes: editNotes } : o
        )
      );
      setEditingId(null);
    } catch (err) {
      console.error("Error updating order:", err);
    }
  };

  const filteredOrders = orders.filter((order) => {
    if (filter === "All") return true;
    return order.status === filter;
  });

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto py-20 text-center">
        <p className="text-gray-400">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-20 px-6">
      <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>

      {/* Stats */}
      {stats && (
        <div className="grid grid-cols-4 gap-4 mb-8">
          <div className="bg-slate-900 p-6 rounded">
            <p className="text-gray-400 mb-2">Total Orders</p>
            <p className="text-3xl font-bold text-primary">{stats.total}</p>
          </div>
          <div className="bg-slate-900 p-6 rounded">
            <p className="text-gray-400 mb-2">Pending</p>
            <p className="text-3xl font-bold text-yellow-500">{stats.pending}</p>
          </div>
          <div className="bg-slate-900 p-6 rounded">
            <p className="text-gray-400 mb-2">Completed</p>
            <p className="text-3xl font-bold text-green-500">{stats.completed}</p>
          </div>
          <div className="bg-slate-900 p-6 rounded">
            <p className="text-gray-400 mb-2">Services</p>
            <p className="text-3xl font-bold text-blue-500">{stats.byService.length}</p>
          </div>
        </div>
      )}

      {/* Filter */}
      <div className="mb-6 flex gap-4">
        {["All", "Pending", "Completed", "In Progress"].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded ${
              filter === status
                ? "bg-primary text-white"
                : "bg-slate-900 text-gray-400"
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Orders Table */}
      <div className="bg-slate-900 rounded overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-gray-700">
            <tr>
              <th className="px-6 py-4">Order ID</th>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Email</th>
              <th className="px-6 py-4">Service</th>
              <th className="px-6 py-4">Budget</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order) => (
                <React.Fragment key={order.order_id}>
                  <tr className="border-b border-gray-700 hover:bg-slate-800">
                    <td className="px-6 py-4 text-primary">{order.order_id}</td>
                    <td className="px-6 py-4">{order.name}</td>
                    <td className="px-6 py-4 text-gray-400">{order.email}</td>
                    <td className="px-6 py-4">{order.service}</td>
                    <td className="px-6 py-4">${order.budget}</td>
                    <td className="px-6 py-4">
                      {editingId === order.order_id ? (
                        <select
                          value={editStatus}
                          onChange={(e) => setEditStatus(e.target.value)}
                          className="bg-slate-700 p-1 rounded text-white"
                        >
                          <option>Pending</option>
                          <option>In Progress</option>
                          <option>Completed</option>
                        </select>
                      ) : (
                        <span
                          className={`px-3 py-1 rounded text-white text-xs ${
                            order.status === "Pending"
                              ? "bg-yellow-600"
                              : order.status === "In Progress"
                              ? "bg-blue-600"
                              : "bg-green-600"
                          }`}
                        >
                          {order.status}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 flex gap-2">
                      {editingId === order.order_id ? (
                        <>
                          <button
                            onClick={() => handleSaveEdit(order.order_id)}
                            className="bg-green-600 px-3 py-1 rounded text-white text-xs"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditingId(null)}
                            className="bg-gray-600 px-3 py-1 rounded text-white text-xs"
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => handleEdit(order)}
                            className="bg-blue-600 px-3 py-1 rounded text-white text-xs"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(order.order_id)}
                            className="bg-red-600 px-3 py-1 rounded text-white text-xs"
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                  {editingId === order.order_id && (
                    <tr className="bg-slate-800">
                      <td colSpan={7} className="px-6 py-4">
                        <div className="mb-3">
                          <label className="block text-gray-400 text-sm mb-2">
                            Notes
                          </label>
                          <textarea
                            value={editNotes}
                            onChange={(e) => setEditNotes(e.target.value)}
                            className="w-full bg-slate-700 p-2 rounded text-white text-sm"
                            rows={3}
                            placeholder="Add internal notes..."
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm text-gray-400">
                          <div>
                            <p className="font-semibold mb-1">Description</p>
                            <p>{order.description}</p>
                          </div>
                          <div>
                            <p className="font-semibold mb-1">Phone</p>
                            <p>{order.phone}</p>
                            {order.file_url && (
                              <p>
                                <a
                                  href={`https://nexvora-h2qo.onrender.com/uploads/${order.file_url}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-primary"
                                >
                                  📎 View File
                                </a>
                              </p>
                            )}
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="px-6 py-4 text-center text-gray-400">
                  No orders found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminOrders;
