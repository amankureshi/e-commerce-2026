
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ProductContext } from "../Context/ProductContext";

const Checkout = () => {
  const { cartItems = [] } = useContext(ProductContext);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [payment, setPayment] = useState("cod");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const shippingCharge = 10;

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * (item.quantity || 1),
    0
  );

  const grandTotal =
    totalPrice + (cartItems.length > 0 ? shippingCharge : 0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setError("");

    if (!cartItems.length) {
      setError("Your cart is empty!");
      return;
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      const orderData = {
        items: cartItems.map((item) => ({
          productId: item.id,
          title: item.title,
          image: item.image,
          price: item.price,
          quantity: item.quantity || 1,
        })),
        shippingAddress: formData,
        paymentMethod: payment,
        subtotal: totalPrice,
        shippingCharge,
        totalAmount: grandTotal,
      };

      const response = await fetch(
        "https://e-commerce-2026-backend-one.vercel.app/api/orders",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(orderData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Order failed");
      }

      setOrderPlaced(true);
    } catch (err) {
      console.error("Order error:", err);
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fff7f5] px-4">
        <div className="bg-white shadow-xl rounded-3xl p-10 text-center max-w-md w-full">
          <div className="w-24 h-24 mx-auto bg-green-100 text-green-600 rounded-full flex items-center justify-center text-5xl mb-6">
            ✓
          </div>
          <h1 className="text-3xl font-bold text-gray-800">
            Order Placed!
          </h1>
          <p className="text-gray-500 mt-3">
            Thank you for shopping with us. Your order has been placed successfully.
          </p>
          <h2 className="text-3xl font-bold text-[#f58a7b] mt-6">
            ${grandTotal.toFixed(2)}
          </h2>
          <button
            onClick={() => navigate("/")}
            className="mt-7 w-full bg-[#f58a7b] hover:bg-[#ed7768] text-white py-4 rounded-xl font-semibold"
          >
            Continue Shopping →
          </button>
        </div>
      </div>
    );
  }

  if (!cartItems.length) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#fff8f6] px-4">
        <div className="text-7xl mb-5">🛍️</div>
        <h1 className="text-3xl font-bold text-gray-800">
          Your Cart is Empty
        </h1>
        <p className="text-gray-500 mt-3">
          Please add products before checkout.
        </p>
        <button
          onClick={() => navigate("/products")}
          className="mt-7 bg-[#f58a7b] text-white px-9 py-3 rounded-xl font-semibold"
        >
          Explore Products →
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fff8f6] ">

      <div className="bg-white border-b border-pink-100 px-4">
        <div className="max-w-7xl mx-auto px-5 py-5 flex justify-between items-center">
          <h1 className="text-2xl font-extrabold text-gray-900">
            Arm<span className="text-[#f58a7b]">anee.</span>
          </h1>
          <span className="text-sm text-gray-500">🔒 Secure Checkout</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="mb-10 px-4">
          <p className="text-[#f58a7b] font-semibold text-sm uppercase tracking-widest mb-2">
            Almost yours!
          </p>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            Complete Your Order
          </h1>
          <p className="text-gray-500 mt-3">
            Fill in your details and get your favorite products delivered.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 mb-9 text-sm font-medium px-4">
          <span className="bg-[#f58a7b] text-white px-4 py-2 rounded-full">
            1. Information
          </span>
          <span className="text-gray-300">━━━━</span>
          <span className="bg-[#ffe9e5] text-[#e57b6d] px-4 py-2 rounded-full">
            2. Payment
          </span>
          <span className="text-gray-300">━━━━</span>
          <span className="bg-gray-100 text-gray-500 px-4 py-2 rounded-full">
            3. Complete
          </span>
        </div>

        <form onSubmit={handlePlaceOrder}>
          <div className="grid lg:grid-cols-3 gap-8 px-4">

            <div className="lg:col-span-2 space-y-7">

              <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-pink-100">

                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-[#fff0ed] flex items-center justify-center text-2xl">
                    📍
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-800">
                      Shipping Information
                    </h2>
                    <p className="text-sm text-gray-400 mt-1">
                      Where should we deliver your order?
                    </p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">

                  {[
                    { name: "fullName", label: "Full Name", placeholder: "Enter your full name", type: "text" },
                    { name: "email", label: "Email Address", placeholder: "example@gmail.com", type: "email" },
                    { name: "phone", label: "Phone Number", placeholder: "Enter phone number", type: "tel" },
                    { name: "city", label: "City", placeholder: "Your city", type: "text" },
                    { name: "pincode", label: "Pincode", placeholder: "Postal code", type: "text" },
                  ].map((field) => (
                    <div key={field.name}>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        name={field.name}
                        value={formData[field.name]}
                        onChange={handleChange}
                        placeholder={field.placeholder}
                        required
                        className="w-full bg-[#fafafa] border border-gray-200 rounded-xl px-4 py-4 outline-none focus:border-[#f58a7b] focus:ring-2 focus:ring-pink-100 transition"
                      />
                    </div>
                  ))}

                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Complete Address
                    </label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      rows="3"
                      placeholder="House number, street, area..."
                      required
                      className="w-full bg-[#fafafa] border border-gray-200 rounded-xl px-4 py-4 outline-none focus:border-[#f58a7b] focus:ring-2 focus:ring-pink-100 transition resize-none"
                    />
                  </div>

                </div>
              </div>

              <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-pink-100">

                <div className="flex items-center gap-4 mb-7">
                  <div className="w-12 h-12 rounded-2xl bg-[#fff0ed] flex items-center justify-center text-2xl">
                    💳
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-800">
                      Payment Method
                    </h2>
                    <p className="text-sm text-gray-400 mt-1">
                      Select your preferred payment option.
                    </p>
                  </div>
                </div>

                {[
                  {
                    value: "cod",
                    title: "Cash On Delivery",
                    desc: "Pay when your order arrives.",
                    icon: "💵",
                  },
                  {
                    value: "card",
                    title: "Credit / Debit Card",
                    desc: "Online card payment.",
                    icon: "💳",
                  },
                ].map((method) => (
                  <label
                    key={method.value}
                    className={`flex items-center gap-4 p-5 rounded-2xl border-2 cursor-pointer transition mb-4 ${payment === method.value
                      ? "border-[#f58a7b] bg-[#fff6f3]"
                      : "border-gray-100 hover:border-pink-200"
                      }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={payment === method.value}
                      onChange={() => setPayment(method.value)}
                      className="accent-[#f58a7b] w-5 h-5"
                    />
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-2xl shadow-sm">
                      {method.icon}
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-gray-800">
                        {method.title}
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        {method.desc}
                      </p>
                    </div>
                    {payment === method.value && (
                      <span className="text-[#f58a7b] text-xl">✓</span>
                    )}
                  </label>
                ))}

                {payment === "card" && (
                  <p className="text-sm text-orange-600 bg-orange-50 rounded-xl p-4">
                    Online card payment is not connected yet. Please select Cash On Delivery for this demo.
                  </p>
                )}
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white rounded-3xl p-6 md:p-7 shadow-sm border border-pink-100 lg:sticky lg:top-6">

                <div className="flex items-center justify-between mb-7">
                  <h2 className="text-xl font-bold text-gray-900">
                    Your Order
                  </h2>
                  <span className="bg-[#fff0ed] text-[#ed7768] text-sm font-bold px-3 py-1 rounded-full">
                    {cartItems.length} Items
                  </span>
                </div>

                <div className="space-y-5 max-h-[350px] overflow-y-auto pr-1">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 items-center border-b border-gray-100 pb-5"
                    >
                      <div className="w-20 h-20 shrink-0 bg-[#faf7f6] rounded-2xl p-2">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-contain"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-800 line-clamp-2 text-sm">
                          {item.title}
                        </h3>
                        <p className="text-gray-400 text-xs mt-2">
                          Quantity: {item.quantity || 1}
                        </p>
                        <p className="font-bold text-[#f58a7b] mt-1">
                          ${(item.price * (item.quantity || 1)).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-dashed border-gray-200 mt-6 pt-6 space-y-4">

                  <div className="flex justify-between text-gray-500 text-sm">
                    <span>Subtotal</span>
                    <span className="font-semibold text-gray-800">
                      ${totalPrice.toFixed(2)}
                    </span>
                  </div>

                  <div className="flex justify-between text-gray-500 text-sm">
                    <span>Shipping Fee</span>
                    <span className="font-semibold text-green-600">
                      ${shippingCharge.toFixed(2)}
                    </span>
                  </div>

                  <div className="border-t border-gray-100 pt-5 flex justify-between items-center">
                    <span className="font-bold text-gray-900 text-lg">
                      Total Amount
                    </span>
                    <span className="text-2xl font-extrabold text-[#f58a7b]">
                      ${grandTotal.toFixed(2)}
                    </span>
                  </div>
                </div>

                {error && (
                  <p className="text-red-500 bg-red-50 p-3 rounded-xl text-sm mt-5">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading || payment === "card"}
                  className="w-full mt-7 bg-[#f58a7b] hover:bg-[#ed7768] disabled:bg-gray-400 text-white py-4 rounded-xl font-bold transition duration-300 shadow-lg shadow-pink-100"
                >
                  {loading ? "Placing Order..." : "Place Order →"}
                </button>

                <div className="flex items-center justify-center gap-2 text-xs text-gray-400 mt-5">
                  🔒 Safe and Secure Checkout
                </div>

                <p className="text-center text-xs text-gray-400 mt-3">
                  Your order details will be reviewed before confirmation.
                </p>

              </div>
            </div>

          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
