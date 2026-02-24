import React from "react";

const Help = () => {
    return (
        <div className="min-h-screen bg-gray-100">

            {/* Header Section */}
            <div className="bg-orange-500 text-white py-12 text-center">
                <h1 className="text-3xl font-bold mb-2">Help & Support</h1>
                <p className="text-sm">
                    We are here to help you with orders, returns, payments and more
                </p>
            </div>

            {/* Search Help */}
            <div className="max-w-4xl mx-auto px-4 -mt-6">
                <div className="bg-white p-6 rounded-lg shadow">
                    <input
                        type="text"
                        placeholder="Search for help..."
                        className="w-full px-4 py-3 border rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                </div>
            </div>

            {/* Help Categories */}
            <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                {[
                    { title: "Orders", desc: "Track, cancel or return orders" },
                    { title: "Payments", desc: "Payment methods & refunds" },
                    { title: "Shipping", desc: "Delivery & address help" },
                    { title: "Account", desc: "Login & security issues" },
                ].map((item, index) => (
                    <div
                        key={index}
                        className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition cursor-pointer"
                    >
                        <h3 className="text-lg font-semibold mb-2 text-gray-800">
                            {item.title}
                        </h3>
                        <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                ))}
            </div>

            {/* FAQ Section */}
            <div className="max-w-4xl mx-auto px-4 pb-12">
                <h2 className="text-2xl font-bold mb-6 text-gray-800">
                    Frequently Asked Questions
                </h2>

                <div className="space-y-4">
                    {[
                        "How can I track my order?",
                        "How do I return a product?",
                        "When will I get my refund?",
                        "How can I change my delivery address?",
                    ].map((question, index) => (
                        <div
                            key={index}
                            className="bg-white p-4 rounded shadow hover:bg-gray-50 cursor-pointer"
                        >
                            <h4 className="font-medium text-gray-700">{question}</h4>
                        </div>
                    ))}
                </div>
            </div>

            {/* Contact Support */}
            <div className="bg-white border-t">
                <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-6 border rounded">
                        <h3 className="font-semibold mb-2">📧 Email Support</h3>
                        <p className="text-sm text-gray-600">support@amazone.com</p>
                    </div>

                    <div className="text-center p-6 border rounded">
                        <h3 className="font-semibold mb-2">📞 Call Us</h3>
                        <p className="text-sm text-gray-600">+91 98765 43210</p>
                    </div>

                    <div className="text-center p-6 border rounded">
                        <h3 className="font-semibold mb-2">💬 Live Chat</h3>
                        <p className="text-sm text-gray-600">Available 24/7</p>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Help;
