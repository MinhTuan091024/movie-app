import React from "react";
import { NavLink } from "react-router-dom";

function Header({ darkMode, toggleDark, search, setSearch }) {

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  const handleClear = () => {
    setSearch("");
  };

  const linkClass = ({ isActive }) =>
    isActive
      ? "text-red-500 font-semibold"
      : "hover:text-red-500 transition";

  return (
    <div
      className={`p-4 flex items-center justify-between ${
        darkMode ? "bg-black text-white" : "bg-white text-black"
      }`}
    >
      {/* LEFT */}
      <div className="flex items-center space-x-6">
        <h1 className="text-[30px] uppercase font-bold text-red-600">
          Movie
        </h1>

        <nav className="flex items-center space-x-4">
          <NavLink to="/" className={linkClass}>
            Home
          </NavLink>

          <NavLink to="/about" className={linkClass}>
            About
          </NavLink>

          <NavLink to="/contact" className={linkClass}>
            Contact
          </NavLink>
        </nav>
      </div>

      {/* RIGHT */}
      <div className="flex items-center space-x-4">

        {/* Search */}
        <form onSubmit={handleSubmit} className="flex items-center space-x-2">
          <input
            type="text"
            placeholder="Tìm phim..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-3 py-2 rounded text-black bg-white"
          />

          {search && (
            <button
              type="button"
              onClick={handleClear}
              className="px-2 text-red-500 font-bold"
            >
              ✕
            </button>
          )}

          <button
            type="submit"
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
          >
            Search
          </button>
        </form>

        {/* Dark mode */}
        <button
          onClick={toggleDark}
          className="px-3 py-2 bg-gray-700 text-white rounded hover:bg-gray-600 transition"
        >
          {darkMode ? "Light" : "Dark"}
        </button>
      </div>
    </div>
  );
}

export default Header;