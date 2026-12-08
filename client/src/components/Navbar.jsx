
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartItems } = useCart();

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex justify-between h-16 items-center">

          {/* Logo */}
          <Link
            to="/"
            className="text-xl font-bold text-pink-600"
          >
            PerfumeStore
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">

            <Link to="/" className="text-gray-700 hover:text-pink-600">
              Home
            </Link>

            <Link to="/about" className="text-gray-700 hover:text-pink-600">
              About
            </Link>

            <Link to="/contact" className="text-gray-700 hover:text-pink-600">
              Contact
            </Link>

            {/* Shopping Cart */}
            <Link
              to="/cart"
              className="relative text-gray-700 hover:text-pink-600 font-medium"
            >
              🛒 Cart

              {cartCount > 0 && (
                <span className="absolute -top-3 -right-4 bg-pink-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-gray-700 text-2xl"
            aria-label="Toggle navigation menu"
          >
            ☰
          </button>

        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="md:hidden pb-4 space-y-3">

            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="block text-gray-700 hover:text-pink-600"
            >
              Home
            </Link>

            <Link
              to="/about"
              onClick={() => setMenuOpen(false)}
              className="block text-gray-700 hover:text-pink-600"
            >
              About
            </Link>

            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="block text-gray-700 hover:text-pink-600"
            >
              Contact
            </Link>

            <Link
              to="/cart"
              onClick={() => setMenuOpen(false)}
              className="block text-gray-700 hover:text-pink-600"
            >
              🛒 Cart ({cartCount})
            </Link>

          </div>
        )}

      </div>
    </nav>
  );
}

export default Navbar;
