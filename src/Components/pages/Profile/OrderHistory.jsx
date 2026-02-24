// src/components/profile/OrderHistory.jsx
import React, { useState } from 'react';

const OrderHistory = ({ orders }) => {
    const [statusFilter, setStatusFilter] = useState('all');

    const statusConfig = {
        all: { label: 'All Orders', color: 'bg-gray-100 text-gray-800' },
        pending: { label: 'Pending', color: 'bg-yellow-100 text-yellow-800', icon: '⏳' },
        processing: { label: 'Processing', color: 'bg-blue-100 text-blue-800', icon: '🔄' },
        shipped: { label: 'Shipped', color: 'bg-purple-100 text-purple-800', icon: '🚚' },
        delivered: { label: 'Delivered', color: 'bg-green-100 text-green-800', icon: '✅' },
        cancelled: { label: 'Cancelled', color: 'bg-red-100 text-red-800', icon: '❌' },
    };

    const filteredOrders = statusFilter === 'all'
        ? orders
        : orders.filter(order => order.status === statusFilter);

    const getStatusInfo = (status) => {
        return statusConfig[status] || statusConfig.pending;
    };

    const handleViewDetails = (orderId) => {
        alert(`Order details for ${orderId} would open in a real application.`);
    };

    const handleTrackOrder = (orderId) => {
        alert(`Tracking page for ${orderId} would open.`);
    };

    const handleBuyAgain = (orderId) => {
        alert(`Reordering items from ${orderId}...`);
    };

    const handleCancelOrder = (orderId) => {
        if (window.confirm(`Are you sure you want to cancel order ${orderId}?`)) {
            alert(`Order ${orderId} cancelled successfully!`);
        }
    };

    return (
        <div className="space-y-8">
            {/* Header with Stats */}
            <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800">Order History</h2>
                        <p className="text-gray-600">Manage and track your purchases</p>
                    </div>
                    <div className="flex items-center space-x-4">
                        <div className="text-right">
                            <p className="text-sm text-gray-500">Total Orders</p>
                            <p className="text-2xl font-bold text-gray-800">{orders.length}</p>
                        </div>
                        <div className="h-10 w-px bg-gray-300"></div>
                        <div className="text-right">
                            <p className="text-sm text-gray-500">Total Spent</p>
                            <p className="text-2xl font-bold text-green-600">
                                ${orders.reduce((sum, order) => sum + order.total, 0).toFixed(2)}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                        {Object.entries(statusConfig).map(([key, config]) => (
                            <button
                                key={key}
                                onClick={() => setStatusFilter(key)}
                                className={`px-4 py-2 rounded-lg font-medium transition-all ${statusFilter === key
                                        ? `${config.color} border-2 border-current`
                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                    }`}
                            >
                                {config.icon && <span className="mr-2">{config.icon}</span>}
                                {config.label}
                                {key !== 'all' && (
                                    <span className="ml-2 bg-white/30 px-2 py-1 rounded-full text-xs">
                                        {orders.filter(o => o.status === key).length}
                                    </span>
                                )}
                            </button>
                        ))}
                    </div>
                    <div className="flex items-center space-x-3">
                        <select className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                            <option>Last 30 days</option>
                            <option>Last 3 months</option>
                            <option>Last year</option>
                            <option>All time</option>
                        </select>
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
                            Export Orders
                        </button>
                    </div>
                </div>
            </div>

            {/* Orders List */}
            <div className="space-y-6">
                {filteredOrders.length > 0 ? (
                    filteredOrders.map((order) => {
                        const statusInfo = getStatusInfo(order.status);

                        return (
                            <div key={order.id} className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                                {/* Order Header */}
                                <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                        <div>
                                            <h3 className="text-lg font-bold text-gray-800">Order {order.orderId}</h3>
                                            <p className="text-gray-600">
                                                Placed on {new Date(order.date).toLocaleDateString('en-US', {
                                                    weekday: 'long',
                                                    year: 'numeric',
                                                    month: 'long',
                                                    day: 'numeric'
                                                })}
                                            </p>
                                        </div>
                                        <div className="flex items-center space-x-4">
                                            <span className={`px-4 py-2 rounded-full font-medium ${statusInfo.color}`}>
                                                {statusInfo.icon && <span className="mr-2">{statusInfo.icon}</span>}
                                                {statusInfo.label}
                                            </span>
                                            <span className="text-2xl font-bold text-gray-900">${order.total.toFixed(2)}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Order Items */}
                                <div className="p-6">
                                    <h4 className="font-medium text-gray-700 mb-4">Items ({order.items.length})</h4>
                                    <div className="space-y-4">
                                        {order.items.map((item) => (
                                            <div key={item.id} className="flex items-center p-3 bg-gray-50 rounded-xl hover:bg-gray-100">
                                                <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                                                    <img
                                                        src={item.image}
                                                        alt={item.name}
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>
                                                <div className="ml-4 flex-1">
                                                    <h5 className="font-medium text-gray-800">{item.name}</h5>
                                                    <div className="flex items-center justify-between mt-2">
                                                        <div className="flex items-center space-x-4">
                                                            <span className="text-sm text-gray-600">Quantity: {item.quantity}</span>
                                                            <span className="text-sm text-gray-600">Price: ${item.price.toFixed(2)}</span>
                                                        </div>
                                                        <span className="font-semibold text-gray-800">
                                                            ${(item.quantity * item.price).toFixed(2)}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Order Actions */}
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-6 pt-6 border-t border-gray-200">
                                        <div className="space-x-3">
                                            <button
                                                onClick={() => handleViewDetails(order.orderId)}
                                                className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
                                            >
                                                View Details
                                            </button>
                                            <button
                                                onClick={() => handleTrackOrder(order.orderId)}
                                                className="px-5 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
                                            >
                                                Track Order
                                            </button>
                                        </div>
                                        <div className="space-x-3">
                                            {order.status === 'delivered' && (
                                                <button
                                                    onClick={() => handleBuyAgain(order.orderId)}
                                                    className="px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
                                                >
                                                    Buy Again
                                                </button>
                                            )}
                                            {order.status === 'pending' && (
                                                <button
                                                    onClick={() => handleCancelOrder(order.orderId)}
                                                    className="px-5 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium"
                                                >
                                                    Cancel Order
                                                </button>
                                            )}
                                            {order.status === 'delivered' && (
                                                <button
                                                    onClick={() => alert('Return process would start')}
                                                    className="px-5 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
                                                >
                                                    Return Item
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Order Timeline */}
                                {order.status !== 'cancelled' && (
                                    <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                                        <h4 className="font-medium text-gray-700 mb-3">Order Status Timeline</h4>
                                        <div className="flex items-center">
                                            {['Ordered', 'Processing', 'Shipped', 'Delivered'].map((step, index) => {
                                                const isCompleted = index <
                                                    (order.status === 'delivered' ? 4 :
                                                        order.status === 'shipped' ? 3 :
                                                            order.status === 'processing' ? 2 : 1);
                                                const isCurrent =
                                                    (order.status === 'pending' && index === 0) ||
                                                    (order.status === 'processing' && index === 1) ||
                                                    (order.status === 'shipped' && index === 2) ||
                                                    (order.status === 'delivered' && index === 3);

                                                return (
                                                    <React.Fragment key={step}>
                                                        <div className="flex flex-col items-center">
                                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${isCompleted ? 'bg-green-500' :
                                                                    isCurrent ? 'bg-blue-500' : 'bg-gray-300'
                                                                }`}>
                                                                <span className="text-white text-sm">
                                                                    {isCompleted ? '✓' : index + 1}
                                                                </span>
                                                            </div>
                                                            <span className="text-xs mt-2 text-gray-600">{step}</span>
                                                        </div>
                                                        {index < 3 && (
                                                            <div className={`h-1 flex-1 mx-2 ${isCompleted ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                                                        )}
                                                    </React.Fragment>
                                                );
                                            })}
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })
                ) : (
                    <div className="text-center py-16 bg-white border border-gray-200 rounded-2xl">
                        <div className="text-6xl mb-6">📦</div>
                        <h3 className="text-2xl font-bold text-gray-700 mb-3">No orders found</h3>
                        <p className="text-gray-500 mb-8 max-w-md mx-auto">
                            {statusFilter === 'all'
                                ? "You haven't placed any orders yet. Start shopping to see your orders here!"
                                : `You don't have any ${statusFilter} orders at the moment.`
                            }
                        </p>
                        <button
                            onClick={() => alert('Redirecting to shop...')}
                            className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium text-lg"
                        >
                            Start Shopping
                        </button>
                    </div>
                )}
            </div>

            {/* Help Section */}
            <div className="bg-gradient-to-r from-gray-900 to-black rounded-2xl p-8 text-white">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                    <div>
                        <h3 className="text-2xl font-bold mb-3">Need help with an order?</h3>
                        <p className="text-gray-300">Our customer support team is here to help you 24/7</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button className="px-6 py-3 bg-white text-gray-900 rounded-lg hover:bg-gray-100 font-medium">
                            📞 Contact Support
                        </button>
                        <button className="px-6 py-3 border border-white/30 text-white rounded-lg hover:bg-white/10 font-medium">
                            💬 Live Chat
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderHistory;