import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router";

function PublicLayout() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "About Us", path: "/about" },
    { label: "How It Works", path: "/how-it-works" },
    { label: "For Brands", path: "/for-brands" },
    { label: "For Creators", path: "/for-creators" },
  ];
    return (
        <div className="min-h-screen flex flex-col m-0 p-0 bg-[#faf9ff]">
            <header className="w-full px-4 sm:px-6 lg:px-10 pt-3 sm:pt-4 z-50 sticky top-0 ">

                {/* MAIN NAVBAR */}
                <div className="max-w-[1200px] mx-auto">

                    <div className="relative bg-white/70 backdrop-blur-xl border border-white rounded-4xl lg:rounded-full shadow-[0_8px_30px_rgba(99,102,241,0.12)] px-4 sm:px-6 lg:px-10">

                        <div className="h-[60px] flex items-center justify-between gap-4">

                            {/* LOGO */}
                            <Link
                                to="/"
                                onClick={closeMenu}
                                className="flex items-center gap-2.5 shrink-0"
                            >
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-md shadow-indigo-200">
                                    <span className="text-white text-lg font-bold">
                                        CM
                                    </span>
                                </div>

                                <span className="text-lg sm:text-xl font-bold tracking-tight text-slate-900">
                                    CollabMarketplace
                                </span>
                            </Link>

                            {/* DESKTOP NAVIGATION */}
                            <nav
                                aria-label="Main navigation"
                                className="hidden lg:flex items-center gap-1 xl:gap-2"
                            >
                                {navLinks.map((item) => (
                                    <NavLink
                                        key={item.path}
                                        to={item.path}
                                        end={item.path === "/"}
                                        className={({ isActive }) =>
                                            `px-3 xl:px-4 py-2.5 rounded-full text-2px font-medium whitespace-nowrap transition-all ${isActive
                                                ? "bg-violet-100 text-violet-700"
                                                : "text-slate-700 hover:bg-slate-100 hover:text-violet-700"
                                            }`
                                        }
                                    >
                                        {item.label}
                                    </NavLink>
                                ))}
                            </nav>

                            {/* AUTH BUTTONS */}
                            <div className="hidden lg:flex items-center gap-3 shrink-0">

                                <Link
                                    to="/login"
                                    className="px-6 py-2.5 rounded-full border border-violet-200 text-slate-800 text-sm font-semibold hover:bg-violet-50 hover:border-violet-300 transition-all"
                                >
                                    Log in
                                </Link>

                                <Link
                                    to="/signup"
                                    className="px-6 py-2.5 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-semibold shadow-md shadow-violet-200 hover:shadow-lg hover:from-violet-700 hover:to-indigo-700 transition-all"
                                >
                                    Sign up
                                </Link>

                            </div>

                            {/* MOBILE MENU BUTTON */}
                            <button
                                type="button"
                                onClick={() => setIsMenuOpen((prev) => !prev)}
                                aria-expanded={isMenuOpen}
                                aria-label="Toggle navigation menu"
                                className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full text-slate-700 hover:bg-violet-50 transition-colors"
                            >
                                {isMenuOpen ? (
                                    <svg
                                        className="w-6 h-6"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M6 18L18 6M6 6l12 12"
                                        />
                                    </svg>
                                ) : (
                                    <svg
                                        className="w-6 h-6"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M4 6h16M4 12h16M4 18h16"
                                        />
                                    </svg>
                                )}
                            </button>
                        </div>

                        {/* MOBILE DROPDOWN */}
                        {isMenuOpen && (
                            <nav
                                aria-label="Mobile navigation"
                                className="lg:hidden border-t border-slate-100 py-4 flex flex-col gap-1"
                            >

                                {navLinks.map((item) => (
                                    <NavLink
                                        key={item.path}
                                        to={item.path}
                                        end={item.path === "/"}
                                        onClick={closeMenu}
                                        className={({ isActive }) =>
                                            `px-4 py-3 rounded-xl text-sm font-medium transition-colors ${isActive
                                                ? "bg-violet-50 text-violet-700"
                                                : "text-slate-700 hover:bg-slate-50"
                                            }`
                                        }
                                    >
                                        {item.label}
                                    </NavLink>
                                ))}

                                {/* MOBILE AUTH BUTTONS */}
                                <div className="grid grid-cols-2 gap-3 mt-3 pt-4 border-t border-slate-100">

                                    <Link
                                        to="/login"
                                        onClick={closeMenu}
                                        className="text-center px-4 py-3 rounded-full border border-violet-200 text-slate-800 text-sm font-semibold hover:bg-violet-50"
                                    >
                                        Log in
                                    </Link>

                                    <Link
                                        to="/signup"
                                        onClick={closeMenu}
                                        className="text-center px-4 py-3 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-semibold shadow-md"
                                    >
                                        Sign up
                                    </Link>

                                </div>

                            </nav>
                        )}

                    </div>
                </div>
            </header>

            <main className="flex-1">
                <Outlet />
            </main>

            <footer className="border-t px-6 py-4 text-sm text-gray-500 text-center">
                © {new Date().getFullYear()} CollabPlatform. All rights reserved.
            </footer>
        </div>
    );
}

export default PublicLayout;
