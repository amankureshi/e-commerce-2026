
import { useEffect, useState } from "react";
import {
    FaBox,
    FaShoppingCart,
    FaUsers,
    FaRupeeSign,
    FaChartLine,
    FaSignOutAlt,
    FaTachometerAlt,
    FaBars,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
    const navigate = useNavigate();
    const [dashboardStats, setDashboardStats] = useState({
        totalProducts: 0,
        totalOrders: 0,
        totalUsers: 0,
        totalRevenue: 0,
        recentActivity: [],
    });

    const user = JSON.parse(localStorage.getItem("user") || "{}");
    console.log("Logged-in User:", user);
    console.log("Stored Token:", localStorage.getItem("token"));
    useEffect(() => {
        const fetchDashboardStats = async () => {
            try {
                const response = await fetch(
                    "https://e-commerce-2026-backend-one.vercel.app/api/admin/stats",
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`,
                        },
                    }
                );

                const data = await response.json();

                console.log("Dashboard API Status:", response.status);
                console.log("Dashboard API Data:", data);

                if (response.ok && data.success) {
                    setDashboardStats({
                        totalProducts: data.totalProducts,
                        totalOrders: data.totalOrders,
                        totalUsers: data.totalUsers,
                        totalRevenue: data.totalRevenue,
                        recentActivity: data.recentActivity || [],
                    });
                } else {
                    console.error("Dashboard API Error:", data.message);
                }
            } catch (error) {
                console.error("Dashboard Stats Error:", error);
            }
        };

        fetchDashboardStats();
    }, []);
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    const stats = [
        {
            title: "Total Products",
            value: dashboardStats.totalProducts,
            icon: <FaBox />,
        },
        {
            title: "Total Orders",
            value: dashboardStats.totalOrders,
            icon: <FaShoppingCart />,
        },
        {
            title: "Total Users",
            value: dashboardStats.totalUsers,
            icon: <FaUsers />,
        },
        {
            title: "Total Revenue",
            value: `₹${dashboardStats.totalRevenue.toLocaleString("en-IN")}`,
            icon: <FaRupeeSign />,
        },
    ];
    return (
        <div className="min-h-screen bg-[#f8f7f4] flex">

            {/* Sidebar */}
            <aside className="hidden md:flex w-64 flex-col bg-[#1D2434] text-white p-6">

                <h2 className="text-2xl font-bold mb-10">
                    Your<span className="text-[#E0BDB7]">Store</span>
                </h2>

                <nav className="space-y-3">
                    <div className="flex items-center gap-3 rounded-xl bg-[#E0BDB7] px-4 py-3 text-[#1D2434] font-semibold">
                        <FaTachometerAlt />
                        Dashboard
                    </div>

                    <div className="flex items-center gap-3 px-4 py-3 text-slate-300">
                        <FaBox />
                        Products
                    </div>

                    <div className="flex items-center gap-3 px-4 py-3 text-slate-300">
                        <FaShoppingCart />
                        Orders
                    </div>

                    <div className="flex items-center gap-3 px-4 py-3 text-slate-300">
                        <FaUsers />
                        Users
                    </div>
                </nav>

                <button
                    onClick={handleLogout}
                    className="mt-auto flex items-center gap-3 rounded-xl px-4 py-3 text-slate-300 hover:bg-white/10 hover:text-white"
                >
                    <FaSignOutAlt />
                    Logout
                </button>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-5 md:p-8">

                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-8">

                    <div>
                        <p className="text-sm text-slate-500">
                            Welcome back,
                        </p>

                        <h1 className="text-2xl md:text-3xl font-bold text-[#1D2434]">
                            Admin Dashboard
                        </h1>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1D2434] text-white font-bold">
                            {user.name?.charAt(0) || "A"}
                        </div>

                        <div>
                            <p className="font-semibold text-[#1D2434]">
                                {user.name || "Admin"}
                            </p>
                            <p className="text-xs text-slate-500">
                                Administrator
                            </p>
                        </div>
                    </div>

                </div>

                {/* Statistics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

                    {stats.map((item, index) => (
                        <div
                            key={index}
                            className="rounded-2xl bg-white p-6 shadow-sm border border-slate-100"
                        >
                            <div className="flex items-center justify-between">

                                <div>
                                    <p className="text-sm text-slate-500">
                                        {item.title}
                                    </p>

                                    <h2 className="mt-3 text-3xl font-bold text-[#1D2434]">
                                        {item.value}
                                    </h2>
                                </div>

                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E0BDB7]/30 text-xl text-[#1D2434]">
                                    {item.icon}
                                </div>

                            </div>
                        </div>
                    ))}

                </div>

                {/* Recent Activity */}
                <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm border border-slate-100">

                    <div className="flex items-center gap-3">
                        <FaChartLine className="text-[#1D2434] text-xl" />

                        <h2 className="text-xl font-bold text-[#1D2434]">
                            Recent Activity
                        </h2>
                    </div>


                    <div className="mt-6 space-y-4">

                        {dashboardStats.recentActivity.length > 0 ? (
                            dashboardStats.recentActivity.map((activity, index) => (
                                <div
                                    key={index}
                                    className="flex items-center gap-4 border-b border-slate-100 pb-4"
                                >
                                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E0BDB7]/30 text-[#1D2434]">
                                        {activity.type === "user" ? (
                                            <FaUsers />
                                        ) : (
                                            <FaShoppingCart />
                                        )}
                                    </div>

                                    <div className="flex-1">
                                        <p className="font-semibold text-[#1D2434]">
                                            {activity.message}
                                        </p>

                                        <p className="text-sm text-slate-400">
                                            {new Date(activity.createdAt).toLocaleString("en-IN")}
                                        </p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="py-10 text-center">
                                <FaBox className="mx-auto text-4xl text-slate-300" />

                                <p className="mt-4 font-semibold text-slate-600">
                                    No activity available
                                </p>

                                <p className="mt-1 text-sm text-slate-400">
                                    Your recent orders and updates will appear here.
                                </p>
                            </div>
                        )}

                    </div>

                </div>

            </main>
        </div>
    );
};

export default Dashboard;
