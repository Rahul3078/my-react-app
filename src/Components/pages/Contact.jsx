import React from "react";

const Contact = () => {
    return (
        <div className="min-h-screen bg-gray-100">

            {/* Hero Section */}
            <div className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto px-4 py-10 text-center">
                    <h1 className="text-3xl font-bold text-gray-800">Contact Us</h1>
                    <p className="text-gray-600 mt-2">
                        Have questions? We’d love to hear from you.
                    </p>
                </div>
            </div>

            {/* Main Section */}
            <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 gap-8">

                {/* Contact Form */}
                <div className="bg-white rounded-lg shadow p-8">
                    <h2 className="text-xl font-semibold mb-6 text-gray-800">
                        Send us a message
                    </h2>

                    <form className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Full Name
                            </label>
                            <input
                                type="text"
                                placeholder="Enter your name"
                                className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-orange-500 focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Email Address
                            </label>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-orange-500 focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Subject
                            </label>
                            <input
                                type="text"
                                placeholder="Order / Payment / Support"
                                className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-orange-500 focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Message
                            </label>
                            <textarea
                                rows="4"
                                placeholder="Write your message..."
                                className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-orange-500 focus:outline-none"
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-orange-500 text-white py-2 rounded-md font-semibold hover:bg-orange-600 transition"
                        >
                            Send Message
                        </button>
                    </form>
                </div>

                {/* Contact Info */}
                <div className="space-y-6">

                    <div className="bg-white rounded-lg shadow p-6">
                        <h3 className="font-semibold text-lg mb-2">📍 Office Address</h3>
                        <p className="text-gray-600 text-sm">
                            ShopEase Pvt Ltd<br />
                            MG Road, Bengaluru<br />
                            Karnataka, India
                        </p>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <h3 className="font-semibold text-lg mb-2">📞 Phone Support</h3>
                        <p className="text-gray-600 text-sm">+91 98765 43210</p>
                        <p className="text-gray-500 text-xs mt-1">
                            Mon – Sat, 9AM – 7PM
                        </p>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <h3 className="font-semibold text-lg mb-2">📧 Email Us</h3>
                        <p className="text-gray-600 text-sm">support@shopease.com</p>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <h3 className="font-semibold text-lg mb-2">💬 Live Chat</h3>
                        <p className="text-gray-600 text-sm">
                            Available 24/7 for quick help
                        </p>
                    </div>

                </div>
            </div>

            {/* Map Placeholder */}
            <div className="max-w-7xl mx-auto px-4 pb-12">
                <div className="bg-gray-300 h-64 rounded-lg flex items-center justify-center text-gray-600">
                    Google Map Integration
                </div>
            </div>
        </div>
    );
};

export default Contact;
