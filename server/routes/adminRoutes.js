import express from "express";
import auth from "../middleware/auth.js";
import adminOnly from "../middleware/adminOnly.js";
import User from "../models/User.js";
import Order from "../models/Order.js";

const router = express.Router();

// Admin Dashboard Test API
router.get("/dashboard", auth, adminOnly, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to Admin Dashboard",
    admin: req.user.name,
  });
});

// Get Total Users
router.get("/users/count", auth, adminOnly, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: "user" });

    res.status(200).json({
      success: true,
      totalUsers,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch users count",
    });
  }
});

// Get Complete Dashboard Statistics
router.get("/stats", auth, adminOnly, async (req, res) => {
  try {
    const [totalUsers, totalOrders, revenueData, recentUsers, recentOrders] =
      await Promise.all([
        User.countDocuments({ role: "user" }),

        Order.countDocuments(),

        Order.aggregate([
          {
            $match: {
              orderStatus: { $ne: "Cancelled" },
            },
          },
          {
            $group: {
              _id: null,
              total: { $sum: "$totalAmount" },
            },
          },
        ]),

        User.find({ role: "user" })
          .select("name createdAt")
          .sort({ createdAt: -1 })
          .limit(5)
          .lean(),

        Order.find()
          .select("totalAmount orderStatus createdAt")
          .sort({ createdAt: -1 })
          .limit(5)
          .lean(),
      ]);

    // Get Total Products from Fake Store API
    let totalProducts = 0;

    try {
      const productResponse = await fetch(
        "https://dummyjson.com/products?limit=0",
      );

      if (productResponse.ok) {
        const products = await productResponse.json();
        totalProducts = products.products.length;
      }
    } catch (error) {
      console.error("Products API Error:", error.message);
    }

    // Combine Recent Users and Orders
    const userActivities = recentUsers.map((item) => ({
      type: "user",
      message: `${item.name} registered`,
      createdAt: item.createdAt,
    }));

    const orderActivities = recentOrders.map((item) => ({
      type: "order",
      message: `New order placed - ₹${item.totalAmount}`,
      status: item.orderStatus,
      createdAt: item.createdAt,
    }));

    const recentActivity = [...userActivities, ...orderActivities]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5);

    res.status(200).json({
      success: true,
      totalProducts,
      totalOrders,
      totalUsers,
      totalRevenue: revenueData[0]?.total || 0,
      recentActivity,
    });
  } catch (error) {
    console.error("Dashboard Stats Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch dashboard statistics",
    });
  }
});

export default router;
