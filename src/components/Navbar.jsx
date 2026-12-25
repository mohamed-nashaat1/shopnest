import { Link, NavLink, useNavigate } from "react-router-dom";
import { Search, User, Heart, ShoppingCart } from "lucide-react";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
];

function Navbar() {
  const navigate = useNavigate();

  function handleSearch(e) {
    e.preventDefault();
    const q = new FormData(e.currentTarget).get("q").trim();
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  }

  return (
    <header className="bg-white shadow-sm">
      <div className="bg-indigo-900 text-white text-sm text-center py-2">
        Free shipping on orders over $50
      </div>

      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-6">
        <Link to="/" className="text-2xl font-bold text-purple-700">
          ShopNest
        </Link>

        <form onSubmit={handleSearch} className="flex flex-1 max-w-xl">
          <input
            type="search"
            name="q"
            aria-label="Search products"
            placeholder="Search for products..."
            className="flex-1 border border-gray-300 rounded-l-lg px-4 py-2 outline-none focus:border-purple-600"
          />
          <button
            type="submit"
            aria-label="Search"
            className="bg-purple-700 text-white px-4 rounded-r-lg"
          >
            <Search size={20} />
          </button>
        </form>

        <div className="flex items-center gap-5 ml-auto">
          <Link to="/login" aria-label="Account">
            <User />
          </Link>
          <Link to="/wishlist" aria-label="Wishlist">
            <Heart />
          </Link>
          <Link to="/cart" aria-label="Cart" className="relative">
            <ShoppingCart />
            <span className="absolute -top-2 -right-2 bg-purple-700 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              0
            </span>
          </Link>
        </div>
      </div>

      <nav className="max-w-7xl mx-auto px-4 flex gap-6">
        {navLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `py-3 border-b-2 ${
                isActive
                  ? "border-purple-700 text-purple-700 font-semibold"
                  : "border-transparent text-gray-700"
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

export default Navbar;