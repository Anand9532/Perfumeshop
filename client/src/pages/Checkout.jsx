
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useCart } from "../context/CartContext";

function Checkout() {
  const { cartItems, setCartItems } = useCart();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: ""
  });

  const total = cartItems.reduce(
    (sum, item) =>
      sum + Number(item.product.price) * item.quantity,
    0
  );

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value
    });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const orderData = {
        customer,
        items: cartItems.map((item) => ({
          productId: item.product._id,
          name: item.product.name,
          price: Number(item.product.price),
          size: item.size,
          quantity: item.quantity
        }))
      };

      const response = await axios.post(
        "http://localhost:5000/api/orders",
        orderData
      );

      setCartItems([]);

      navigate("/order-success", {
        state: { order: response.data.order }
      });

    } catch (err) {
      console.error("Order placement failed:", err);
      setError(
        err.response?.data?.message ||
        "Unable to place your order. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-3xl mx-auto p-10 text-center">
        <h1 className="text-3xl font-bold mb-4">
          Your Cart is Empty
        </h1>
        <Link to="/" className="text-pink-600 underline">
          Continue Shopping
        </Link>
      </div>
    );
  }

  const fields = [
    ["name", "Full Name", "text"],
    ["email", "Email Address", "email"],
    ["phone", "Phone Number", "tel"],
    ["address", "Full Address", "text"],
    ["city", "City", "text"],
    ["state", "State", "text"],
    ["pincode", "PIN Code", "text"]
  ];

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8">
        Checkout
      </h1>

      <div className="grid md:grid-cols-2 gap-10">

        <form onSubmit={handlePlaceOrder}>
          <h2 className="text-xl font-semibold mb-5">
            Delivery Information
          </h2>

          <div className="space-y-4">
            {fields.map(([name, label, type]) => (
              <div key={name}>
                <label className="block mb-1 font-medium">
                  {label}
                </label>

                <input
                  type={type}
                  name={name}
                  value={customer[name]}
                  onChange={handleChange}
                  required
                  maxLength={name === "pincode" ? 10 : undefined}
                  className="w-full border rounded-lg p-3"
                  placeholder={`Enter ${label.toLowerCase()}`}
                />
              </div>
            ))}
          </div>

          <div className="mt-6 border rounded-lg p-4">
            <h3 className="font-semibold mb-2">
              Payment Method
            </h3>
            <p className="text-green-700 font-medium">
              Cash on Delivery (COD)
            </p>
            <p className="text-sm text-gray-500">
              Pay when your order is delivered.
            </p>
          </div>

          {error && (
            <p className="text-red-600 mt-4">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-6 bg-pink-600 text-white py-3 rounded-full hover:bg-pink-700 disabled:opacity-50"
          >
            {loading ? "Placing Order..." : "Place Order"}
          </button>
        </form>

        <div className="border rounded-xl p-6 h-fit">
          <h2 className="text-xl font-semibold mb-5">
            Order Summary
          </h2>

          {cartItems.map((item) => (
            <div
              key={`${item.product._id}-${item.size}`}
              className="flex justify-between gap-3 mb-4"
            >
              <div>
                <p className="font-medium">
                  {item.product.name}
                </p>
                <p className="text-sm text-gray-500">
                  {item.size} × {item.quantity}
                </p>
              </div>

              <p className="font-medium">
                ₹{(
                  Number(item.product.price) * item.quantity
                ).toFixed(2)}
              </p>
            </div>
          ))}

          <hr className="my-4" />

          <div className="flex justify-between font-bold text-xl">
            <span>Total</span>
            <span>₹{total.toFixed(2)}</span>
          </div>

          <p className="text-sm text-gray-500 mt-3">
            Payment will be collected on delivery.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Checkout;
