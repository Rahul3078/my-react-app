// src/pages/ProfilePage.jsx
import React, { useEffect, useState } from 'react';
import UserDetails from './UserDetails';
import OrderHistory from './OrderHistory';
import UpdateProfile from './UpdateProfile';
import Listitem from './Listitem';
import axios from 'axios';

const ProfilePage = () => {
    const [activeTab, setActiveTab] = useState('details');
    const [user, setUser] = useState(() => {
        // Load initial user data from localStorage
        const savedUserData = localStorage.getItem("userData");
        return savedUserData ? JSON.parse(savedUserData) : {};
    });

    let userId = localStorage.getItem("userId");
    const [orders] = useState([
        {
            id: '1',
            orderId: 'ORD-2024-001',
            date: '2024-01-15',
            status: 'delivered',
            total: 299.99,
            items: [
                { id: '1', name: 'Wireless Bluetooth Headphones', price: 199.99, quantity: 1, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80' },
                { id: '2', name: 'Premium Phone Case', price: 25.00, quantity: 2, image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80' },
                { id: '3', name: 'Tempered Glass Screen Protector', price: 15.00, quantity: 2, image: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80' }
            ]
        },
        {
            id: '2',
            orderId: 'ORD-2024-002',
            date: '2024-01-10',
            status: 'shipped',
            total: 89.99,
            items: [
                { id: '4', name: 'Cotton T-Shirt', price: 24.99, quantity: 2, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80' },
                { id: '5', name: 'Ceramic Coffee Mug', price: 14.99, quantity: 1, image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80' }
            ]
        },
        {
            id: '3',
            orderId: 'ORD-2024-003',
            date: '2024-01-05',
            status: 'processing',
            total: 450.50,
            items: [
                { id: '6', name: 'Smart Watch Series 5', price: 299.99, quantity: 1, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80' },
                { id: '7', name: 'Fast Charger Cable', price: 25.51, quantity: 3, image: 'https://images.unsplash.com/photo-1588514912908-8f5891714f8d?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80' }
            ]
        },
        {
            id: '4',
            orderId: 'ORD-2023-012',
            date: '2023-12-20',
            status: 'delivered',
            total: 159.75,
            items: [
                { id: '8', name: 'Wireless Mouse', price: 45.99, quantity: 1, image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80' },
                { id: '9', name: 'Mechanical Keyboard', price: 89.99, quantity: 1, image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80' }
            ]
        }
    ]);

    const getUserDetail = async () => {
        try {
            const token = localStorage.getItem("token");
            if (!token || !userId) {
                console.log("No token or userId found");
                return;
            }

            const result = await axios.get(`http://157.66.191.24:4447/api/getUserDetails?userId=${userId}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (result?.data?.data) {
                setUser(result.data.data);
                // Update localStorage with fresh data
                localStorage.setItem("userData", JSON.stringify(result.data.data));
            }
        } catch (error) {
            console.log("Error fetching user details:", error);
        }
    };

    const handleProfileUpdate = async () => {
        // Refresh user data after update
        await getUserDetail();
        alert('Profile updated successfully!');
    };

    useEffect(() => {
        // Always try to fetch fresh data, but show cached data immediately
        getUserDetail();
    }, []);

    // Get profile image URL - fixed property name
    const getProfileImage = () => {
        if (user.profileImage) {
            return `http://157.66.191.24:4447/uploads/${user.profileImage}`;
        }
        return 'https://via.placeholder.com/150';
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                    {/* Header with User Info */}
                    <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 px-6 py-8 sm:py-12">
                        <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-6 sm:space-y-0 sm:space-x-6">
                            <div className="relative">
                                <div className="w-32 h-32 rounded-full border-4 border-white/30 shadow-2xl overflow-hidden">
                                    <img
                                        src={getProfileImage()}
                                        alt="Profile"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="absolute bottom-0 right-0 bg-green-500 rounded-full p-2 border-4 border-white shadow-lg">
                                    <div className="w-4 h-4"></div>
                                </div>
                            </div>
                            <div className="text-center sm:text-left flex-1">
                                <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
                                    {user.userName || 'User Name'}
                                </h1>
                                <p className="text-blue-100 text-lg mb-4">
                                    {user.email || 'user@example.com'}
                                </p>
                                <div className="flex flex-wrap justify-center sm:justify-start gap-3">
                                    <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm text-white font-medium">
                                        {user.role === 'admin' ? '👑 Admin' : '👑 Premium Member'}
                                    </span>
                                    <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm text-white font-medium">
                                        📦 {user.totalOrders || 0} Total Orders
                                    </span>
                                    <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm text-white font-medium">
                                        🌍 {user.countryName || 'Country not set'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Tabs Navigation */}
                    <div className="border-b border-gray-200 bg-white">
                        <div className="max-w-7xl mx-auto">
                            <nav className="flex overflow-x-auto">
                                {[
                                    { id: 'details', label: 'Profile Details', icon: '👤', desc: 'View your information' },
                                    { id: 'orders', label: 'Order History', icon: '📦', desc: 'Track your orders' },
                                    { id: 'update', label: 'Update Profile', icon: '⚙️', desc: 'Edit your details' },
                                    { id: 'security', label: 'Security', icon: '🔒', desc: 'Password & security' },
                                    { id: 'wishlist', label: 'Wishlist', icon: '❤️', desc: 'Saved items' },
                                ].map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => tab.id !== 'security' ? setActiveTab(tab.id) : alert(`${tab.label} page would open in a real app`)}
                                        className={`flex flex-col items-center justify-center flex-1 min-w-[140px] py-4 px-2 border-b-2 transition-all duration-200 ${activeTab === tab.id
                                            ? 'border-blue-600 text-blue-600 bg-blue-50/50'
                                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 hover:bg-gray-50/50'
                                            }`}
                                    >
                                        <span className="text-xl mb-2">{tab.icon}</span>
                                        <span className="font-medium text-sm mb-1">{tab.label}</span>
                                        <span className="text-xs text-gray-400">{tab.desc}</span>
                                    </button>
                                ))}
                            </nav>
                        </div>
                    </div>

                    {/* Tab Content */}
                    <div className="p-6 sm:p-8">
                        {activeTab === 'details' && (
                            <UserDetails user={user} />
                        )}
                        {activeTab === 'orders' && (
                            <OrderHistory orders={orders} />
                        )}
                        {activeTab === 'update' && (
                            <UpdateProfile user={user} onUpdate={handleProfileUpdate} />
                        )}
                        {activeTab === 'wishlist' && (
                            <Listitem list={list} />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;