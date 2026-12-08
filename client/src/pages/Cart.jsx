
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const { cartItems, setCartItems } = useCart();

  const updateQuantity = (productId, size, change) => {
    setCartItems((items) =>
      items
        .map((item) =>
          item.product._id === productId && item.size === size
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (productId, size) => {
    setCartItems((items) =>
      items.filter(
        (item) =>
          !(item.product._id === productId && item.size === size)
      )
    );
  };

  const total = cartItems.reduce(
    (sum, item) => sum + Number(item.product.price) * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="max-w-5xl mx-auto p-10 text-center">
        <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-gray-600 mb-6">
          Discover your favourite fragrances!
        </p>
        <Link
          to="/"
          className="bg-pink-600 text-white px-6 py-3 rounded-full"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

      <div className="space-y-6">
        {cartItems.map((item) => (
          <div
            key={`${item.product._id}-${item.size}`}
            className="flex flex-col sm:flex-row items-center gap-5 border rounded-xl p-4"
          >
            <img
              src={item.product.images?.[0]}
              alt={item.product.name}
              className="w-28 h-28 object-cover rounded-lg"
            />

            <div className="flex-1">
              <h2 className="text-xl font-semibold">
                {item.product.name}
              </h2>
              <p className="text-gray-600">Size: {item.size}</p>
              <p className="text-pink-600 font-semibold">
                ₹{item.product.price}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() =>
                  updateQuantity(item.product._id, item.size, -1)
                }
                className="border px-3 py-1 rounded"
              >
                -
              </button>

              <span>{item.quantity}</span>

              <button
                onClick={() =>
                  updateQuantity(item.product._id, item.size, 1)
                }
                className="border px-3 py-1 rounded"
              >
                +
              </button>
            </div>

            <button
              onClick={() => removeItem(item.product._id, item.size)}
              className="text-red-600 hover:underline"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 text-right border-t pt-6">
        <h2 className="text-2xl font-bold">
          Total: ₹{total.toFixed(2)}
        </h2>

        <Link
          to="/"
          className="inline-block mt-4 bg-pink-600 text-white px-6 py-3 rounded-full"
        >
          Continue Shopping
        </Link>
        <Link
  to="/checkout"
  className="inline-block mt-4 ml-3 bg-green-600 text-white px-6 py-3 rounded-full"
>
  Proceed to Checkout
</Link>
      </div>
    </div>
  );
}

export default Cart;
