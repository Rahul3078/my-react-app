import React from "react";

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300">
            {/* Top Footer */}
            <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

                {/* Brand */}
                <div>
                    <h2 className="text-2xl font-bold text-white mb-4">ShopEase</h2>
                    <p className="text-sm">
                        Your one-stop destination for quality products at the best prices.
                    </p>
                    <div className="flex gap-4 mt-4">
                        <i className="fa-brands fa-facebook-f hover:text-white cursor-pointer"></i>
                        <i className="fa-brands fa-instagram hover:text-white cursor-pointer"></i>
                        <i className="fa-brands fa-twitter hover:text-white cursor-pointer"></i>
                        <i className="fa-brands fa-linkedin hover:text-white cursor-pointer"></i>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-4">
                        Quick Links
                    </h3>
                    <ul className="space-y-2 text-sm">
                        <li className="hover:text-white cursor-pointer">Home</li>
                        <li className="hover:text-white cursor-pointer">Shop</li>
                        <li className="hover:text-white cursor-pointer">Wishlist</li>
                        <li className="hover:text-white cursor-pointer">Cart</li>
                        <li className="hover:text-white cursor-pointer">My Account</li>
                    </ul>
                </div>

                {/* Customer Support */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-4">
                        Customer Support
                    </h3>
                    <ul className="space-y-2 text-sm">
                        <li className="hover:text-white cursor-pointer">FAQ</li>
                        <li className="hover:text-white cursor-pointer">Returns</li>
                        <li className="hover:text-white cursor-pointer">Shipping</li>
                        <li className="hover:text-white cursor-pointer">Privacy Policy</li>
                        <li className="hover:text-white cursor-pointer">Terms & Conditions</li>
                    </ul>
                </div>

                {/* Newsletter */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-4">
                        Newsletter
                    </h3>
                    <p className="text-sm mb-4">
                        Subscribe to get special offers & updates.
                    </p>
                    <div className="flex">
                        <input
                            type="email"
                            placeholder="Your email"
                            className="w-full px-3 py-2 rounded-l-md text-black focus:outline-none"
                        />
                        <button className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-r-md text-white font-semibold">
                            Subscribe
                        </button>
                    </div>
                </div>

            </div>

            {/* Bottom Footer */}
            <div className="border-t border-gray-700 py-4 text-center text-sm">
                © {new Date().getFullYear()} ShopEase. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
