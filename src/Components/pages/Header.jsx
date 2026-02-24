import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaShoppingCart, FaHeart, FaSignOutAlt } from "react-icons/fa";

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userName, setUserName] = useState("");
    const navigate = useNavigate();

    // Check login status on component mount and when storage changes
    useEffect(() => {
        checkLoginStatus();

        // Listen for storage changes (for login/logout from other tabs/components)
        window.addEventListener('storage', checkLoginStatus);

        return () => {
            window.removeEventListener('storage', checkLoginStatus);
        };
    }, []);

    const checkLoginStatus = () => {
        const userId = localStorage.getItem("userId");
        const storedName = localStorage.getItem("userName") || "User";

        if (userId) {
            setIsLoggedIn(true);
            setUserName(storedName);
        } else {
            setIsLoggedIn(false);
            setUserName("");
        }
    };

    const handleLogout = () => {
        // Clear all user data from localStorage
        localStorage.removeItem("token");
        localStorage.removeItem("userId");
        localStorage.removeItem("userName");
        localStorage.removeItem("userEmail");

        // Update state
        setIsLoggedIn(false);
        setUserName("");

        // Close mobile menu if open
        setMenuOpen(false);

        // Redirect to home page
        navigate("/");

        // Show logout success message
        alert("You have been logged out successfully!");
    };

    const handleLoginClick = () => {
        setMenuOpen(false);
        navigate("/login");
    };

    const handleProfileClick = () => {
        setMenuOpen(false);
        navigate("/profilepage");
    };

    return (
        <header className="sticky top-0 z-50 bg-white shadow-md">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex items-center justify-between h-16">

                    {/* Logo */}
                    <div className="text-2xl font-bold text-orange-500">
                        <Link to="/" onClick={() => setMenuOpen(false)}>ShopEase</Link>
                    </div>

                    {/* Desktop Menu */}
                    <nav className="hidden md:flex">
                        <ul className="flex items-center gap-6 font-medium text-gray-700">
                            <li>
                                <Link to="/" className="hover:text-orange-500 transition-colors">
                                    Home
                                </Link>
                            </li>
                            {/* <li>
                                <Link to="/services" className="hover:text-orange-500 transition-colors">
                                    Services
                                </Link>
                            </li> */}
                            <li>
                                <Link to="/contact" className="hover:text-orange-500 transition-colors">
                                    Contact
                                </Link>
                            </li>
                            <li>
                                <Link to="/help" className="hover:text-orange-500 transition-colors">
                                    Help
                                </Link>
                            </li>

                            {/* Wishlist Icon */}
                            <li>
                                <Link
                                    to="/wishlist"
                                    className="hover:text-orange-500 transition-colors flex items-center gap-1"
                                >
                                    <FaHeart className="text-lg" />
                                    <span className="hidden lg:inline">Wishlist</span>
                                </Link>
                            </li>

                            {/* Cart Icon */}
                            <li>
                                <Link
                                    to="/cart"
                                    className="hover:text-orange-500 transition-colors flex items-center gap-1"
                                >
                                    <FaShoppingCart className="text-lg" />
                                    <span className="hidden lg:inline">Cart</span>
                                </Link>
                            </li>

                            {/* Login/Logout & Profile Section */}
                            <li className="flex items-center gap-4">
                                {isLoggedIn ? (
                                    <>
                                        {/* User Profile Dropdown */}
                                        <div className="relative group">
                                            <button className="flex items-center gap-2 hover:text-orange-500 transition-colors">
                                                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                                                    <FaUser className="text-orange-500" />
                                                </div>
                                                <span className="font-medium hidden lg:inline">
                                                    Hi, {userName.split(' ')[0]}
                                                </span>
                                            </button>

                                            {/* Dropdown Menu */}
                                            <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                                                <div className="py-2">
                                                    <Link
                                                        to="/profilepage"
                                                        className="block px-4 py-2 text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors"
                                                    >
                                                        My Profile
                                                    </Link>
                                                    <Link
                                                        to="/orders"
                                                        className="block px-4 py-2 text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors"
                                                    >
                                                        My Orders
                                                    </Link>
                                                    <button
                                                        onClick={handleLogout}
                                                        className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 transition-colors flex items-center gap-2"
                                                    >
                                                        <FaSignOutAlt />
                                                        Logout
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </>
                                ) : (
                                    <Link
                                        to="/login"
                                        className="border border-orange-500 text-orange-500 px-4 py-2 rounded-lg hover:bg-orange-500 hover:text-white transition-colors font-medium"
                                    >
                                        Login
                                    </Link>
                                )}
                            </li>
                        </ul>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="md:hidden text-2xl text-gray-700 hover:text-orange-500 transition-colors"
                    >
                        {menuOpen ? "✕" : "☰"}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="md:hidden bg-white border-t border-gray-200 px-4 py-4 shadow-lg">
                    <ul className="flex flex-col gap-3 font-medium text-gray-700">
                        <li>
                            <Link
                                to="/"
                                onClick={() => setMenuOpen(false)}
                                className="block py-2 hover:text-orange-500 transition-colors"
                            >
                                Home
                            </Link>
                        </li>
                        {/* <li>
                            <Link
                                to="/services"
                                onClick={() => setMenuOpen(false)}
                                className="block py-2 hover:text-orange-500 transition-colors"
                            >
                                Services
                            </Link>
                        </li> */}
                        <li>
                            <Link
                                to="/contact"
                                onClick={() => setMenuOpen(false)}
                                className="block py-2 hover:text-orange-500 transition-colors"
                            >
                                Contact
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/help"
                                onClick={() => setMenuOpen(false)}
                                className="block py-2 hover:text-orange-500 transition-colors"
                            >
                                Help
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/wishlist"
                                onClick={() => setMenuOpen(false)}
                                className="block py-2 hover:text-orange-500 transition-colors flex items-center gap-2"
                            >
                                <FaHeart /> Wishlist
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/cart"
                                onClick={() => setMenuOpen(false)}
                                className="block py-2 hover:text-orange-500 transition-colors flex items-center gap-2"
                            >
                                <FaShoppingCart /> Cart
                            </Link>
                        </li>

                        {/* Mobile Login/Logout Section */}
                        <li className="border-t border-gray-100 pt-3 mt-1">
                            {isLoggedIn ? (
                                <>
                                    <div className="flex items-center gap-3 mb-3 p-2 bg-gray-50 rounded-lg">
                                        <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                                            <FaUser className="text-orange-500" />
                                        </div>
                                        <div>
                                            <p className="font-semibold">Hi, {userName.split(' ')[0]}</p>
                                            <p className="text-sm text-gray-500">Welcome back!</p>
                                        </div>
                                    </div>
                                    <Link
                                        to="/profilepage"
                                        onClick={() => setMenuOpen(false)}
                                        className="block py-2 hover:text-orange-500 transition-colors"
                                    >
                                        My Profile
                                    </Link>
                                    <button
                                        onClick={handleLogout}
                                        className="w-full text-left py-2 text-red-600 hover:text-red-700 transition-colors flex items-center gap-2"
                                    >
                                        <FaSignOutAlt /> Logout
                                    </button>
                                </>
                            ) : (
                                <button
                                    onClick={handleLoginClick}
                                    className="w-full border border-orange-500 text-orange-500 px-4 py-3 rounded-lg hover:bg-orange-500 hover:text-white transition-colors font-medium text-center"
                                >
                                    Login / Sign Up
                                </button>
                            )}
                        </li>
                    </ul>
                </div>
            )}
        </header>
    );
};

export default Header;