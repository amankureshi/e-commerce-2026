
import React, { useContext, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { ProductContext } from "../Context/ProductContext";
import { useAuth } from "../Context/AuthContext";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const { cartItems } = useContext(ProductContext);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Products", path: "/products" },
    { name: "Contact", path: "/contact" },
  ];

  const cartCount = cartItems.reduce(
    (total, item) => total + (item.quantity || 1),
    0
  );

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/login");
  };

  const userName = user?.name || "User";
  const firstLetter = userName.charAt(0).toUpperCase();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-xl">

      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10 xl:px-12 ">

        {/* LOGO */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="group flex items-center gap-2"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-lg font-black text-white shadow-lg shadow-slate-900/20 transition-all duration-300 group-hover:rotate-[-5deg] group-hover:bg-pink-700">
            A
          </div>

          <div className="leading-none">
            <span className="block text-lg font-extrabold tracking-tight text-slate-900">
              Armanee
            </span>

            <span className="text-[9px] font-medium uppercase tracking-[0.25em] text-slate-400">
              Store
            </span>
          </div>
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `relative uppercase py-2 text-xs font-medium transition-colors duration-300 ${isActive
                  ? "text-slate-900"
                  : "text-slate-500 hover:text-slate-900"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.name}

                  <span
                    className={`absolute bottom-0 left-0 h-0.5 rounded-full bg-pink-600 transition-all duration-300 ${isActive ? "w-full" : "w-0"
                      }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* RIGHT ACTIONS */}
        <div className="hidden items-center gap-3 sm:flex">

          {/* USER PROFILE */}
          {user ? (
            <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 px-3 py-2">

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-pink-600 to-rose-400 text-lg font-bold text-white shadow-md">
                {firstLetter}
              </div>

              <div className="leading-tight">
                <p className="text-[11px] font-medium text-slate-400">
                  Welcome back,
                </p>

                <p className="max-w-32 truncate text-sm font-bold text-slate-900">
                  Hello, {userName}!
                </p>
              </div>

              <button
                onClick={handleLogout}
                className="ml-1 rounded-lg px-2 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-50"
              >
                Logout
              </button>

            </div>
          ) : (
            <Link
              to="/login"
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-pink-500 hover:text-pink-600"
            >
              Login / Sign Up
            </Link>
          )}

          {/* CART */}
          <Link
            to="/cart"
            aria-label="Shopping cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 transition-all duration-300 hover:bg-slate-100 hover:text-slate-900"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 1.9-1.4L21 8H6"
              />

              <circle cx="10" cy="20" r="1" />
              <circle cx="18" cy="20" r="1" />
            </svg>

            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#f3dfda] px-1 text-[10px] font-bold text-black">
                {cartCount}
              </span>
            )}
          </Link>

          {/* SHOP BUTTON */}
          <Link
            to="/products"
            className="ml-1 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-slate-900/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-pink-700 hover:shadow-lg"
          >
            Shop Now
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 transition-colors hover:bg-slate-100 sm:hidden"
        >
          {menuOpen ? (
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 6l12 12M18 6 6 18"
              />
            </svg>
          ) : (
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 7h16M4 12h16M4 17h16"
              />
            </svg>
          )}
        </button>

      </nav>

      {/* MOBILE MENU */}
      <div
        className={`overflow-hidden border-t border-slate-100 bg-white transition-all duration-300 sm:hidden ${menuOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
          }`}
      >
        <div className="mx-auto max-w-7xl px-5 py-5">

          {/* MOBILE USER PROFILE */}
          {user ? (
            <div className="mb-5 flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-4">

              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-pink-600 to-rose-400 text-lg font-bold text-white">
                  {firstLetter}
                </div>

                <div>
                  <p className="text-xs text-slate-400">
                    Welcome back,
                  </p>

                  <p className="font-bold text-slate-900">
                    Hello, {userName}!
                  </p>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-600"
              >
                Logout
              </button>

            </div>
          ) : (
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="mb-5 block rounded-xl bg-slate-900 px-4 py-3 text-center font-semibold text-white"
            >
              Login / Sign Up
            </Link>
          )}

          {/* MENU LINKS */}
          <div className="flex flex-col">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `border-b border-slate-100 py-3.5 text-sm font-medium ${isActive
                    ? "text-pink-600"
                    : "text-slate-600 hover:text-slate-900"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* MOBILE CART */}
          <Link
            to="/cart"
            onClick={() => setMenuOpen(false)}
            className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Cart

            <span className="rounded-full bg-pink-100 px-2 py-0.5 text-xs font-bold text-pink-700">
              {cartCount}
            </span>
          </Link>

          {/* MOBILE SHOP BUTTON */}
          <Link
            to="/products"
            onClick={() => setMenuOpen(false)}
            className="mt-3 flex items-center justify-center rounded-xl bg-slate-900 py-3 text-sm font-semibold text-white transition hover:bg-pink-700"
          >
            Shop Now
          </Link>

        </div>
      </div>

    </header>
  );
};

export default Navbar;
