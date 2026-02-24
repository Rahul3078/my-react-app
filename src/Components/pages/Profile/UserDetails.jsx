// src/components/profile/UserDetails.jsx

const UserDetails = ({ user }) => {
    return (
        <div className="space-y-8">
            {/* Welcome Message */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-2xl p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Welcome back, {user.userName}! 👋</h2>
                <p className="text-gray-600">
                    Here's your complete profile overview. Member since {new Date(user.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                    })}.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column - Personal Info */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Personal Information Card */}
                    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-bold text-gray-800">Personal Information</h3>
                            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                                {user.isAdmin ? 'Admin User' : 'Verified User'} ✅
                            </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-1">
                                <label className="text-sm text-gray-500">Full Name</label>
                                <p className="text-lg font-semibold text-gray-800">{user.userName}</p>
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm text-gray-500">Email Address</label>
                                <p className="text-lg font-semibold text-gray-800 flex items-center">
                                    {user.email}
                                    <span className="ml-2 text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Verified</span>
                                </p>
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm text-gray-500">Unique Username</label>
                                <p className="text-lg font-semibold text-gray-800">{user.uniqueName}</p>
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm text-gray-500">Country</label>
                                <p className="text-lg font-semibold text-gray-800">{user.countryName || 'Not specified'}</p>
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm text-gray-500">User Role</label>
                                <p className="text-lg font-semibold text-gray-800 capitalize">{user.role || 'user'}</p>
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm text-gray-500">Member Since</label>
                                <p className="text-lg font-semibold text-gray-800">
                                    {new Date(user.createdAt).toLocaleDateString('en-US', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit'
                                    })}
                                </p>
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm text-gray-500">Last Updated</label>
                                <p className="text-lg font-semibold text-gray-800">
                                    {new Date(user.updatedAt).toLocaleDateString('en-US', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit'
                                    })}
                                </p>
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm text-gray-500">User ID</label>
                                <p className="text-lg font-semibold text-gray-800 text-sm truncate" title={user._id}>
                                    {user._id}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Account Status Card */}
                    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6">
                        <h3 className="text-xl font-bold text-gray-800 mb-6">Account Status</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="bg-blue-50 p-4 rounded-xl text-center">
                                <div className="text-2xl font-bold text-blue-600">{user.totalOrders || 0}</div>
                                <div className="text-sm text-gray-600">Total Orders</div>
                            </div>
                            <div className="bg-green-50 p-4 rounded-xl text-center">
                                <div className="text-2xl font-bold text-green-600">{user.completedOrders || 0}</div>
                                <div className="text-sm text-gray-600">Completed</div>
                            </div>
                            <div className="bg-yellow-50 p-4 rounded-xl text-center">
                                <div className="text-2xl font-bold text-yellow-600">{user.pendingOrders || 0}</div>
                                <div className="text-sm text-gray-600">Pending</div>
                            </div>
                            <div className="bg-purple-50 p-4 rounded-xl text-center">
                                <div className="text-2xl font-bold text-purple-600">1,250</div>
                                <div className="text-sm text-gray-600">Loyalty Points</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column - Stats & Activity */}
                <div className="space-y-8">
                    {/* Profile Summary Card */}
                    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6">
                        <h3 className="text-xl font-bold text-gray-800 mb-6">Profile Summary</h3>
                        <div className="space-y-4">
                            <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                                <span className="text-xl mr-3 text-blue-500">👤</span>
                                <div>
                                    <div className="font-medium">{user.userName}</div>
                                    <div className="text-sm text-gray-500">Username: {user.uniqueName}</div>
                                </div>
                            </div>
                            <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                                <span className="text-xl mr-3 text-green-500">📧</span>
                                <div>
                                    <div className="font-medium">{user.email}</div>
                                    <div className="text-sm text-gray-500">Verified Email</div>
                                </div>
                            </div>
                            <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                                <span className="text-xl mr-3 text-purple-500">🌍</span>
                                <div>
                                    <div className="font-medium">{user.countryName || 'Country not set'}</div>
                                    <div className="text-sm text-gray-500">Location</div>
                                </div>
                            </div>
                            <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                                <span className="text-xl mr-3 text-orange-500">👑</span>
                                <div>
                                    <div className="font-medium capitalize">{user.role || 'User'}</div>
                                    <div className="text-sm text-gray-500">{user.isAdmin ? 'Administrator' : 'Regular User'}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Recent Activity Card */}
                    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6">
                        <h3 className="text-xl font-bold text-gray-800 mb-6">Recent Activity</h3>
                        <div className="space-y-4">
                            {[
                                { action: 'Account created', time: new Date(user.createdAt).toLocaleDateString(), icon: '🎉', color: 'text-green-500' },
                                { action: 'Profile last updated', time: new Date(user.updatedAt).toLocaleDateString(), icon: '📝', color: 'text-blue-500' },
                                { action: 'Logged in today', time: 'Just now', icon: '🔑', color: 'text-purple-500' },
                                { action: 'Active session', time: 'Currently online', icon: '💚', color: 'text-green-500' },
                            ].map((activity, idx) => (
                                <div key={idx} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                                    <div className="flex items-center">
                                        <span className={`text-xl mr-3 ${activity.color}`}>{activity.icon}</span>
                                        <span className="text-gray-700">{activity.action}</span>
                                    </div>
                                    <span className="text-sm text-gray-500">{activity.time}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-6 text-white">
                        <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
                        <div className="grid grid-cols-2 gap-3">
                            <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg p-3 flex flex-col items-center justify-center transition-colors">
                                <span className="text-2xl mb-2">⚙️</span>
                                <span className="text-sm font-medium">Edit Profile</span>
                            </button>
                            <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg p-3 flex flex-col items-center justify-center transition-colors">
                                <span className="text-2xl mb-2">🔒</span>
                                <span className="text-sm font-medium">Security</span>
                            </button>
                            <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg p-3 flex flex-col items-center justify-center transition-colors">
                                <span className="text-2xl mb-2">📦</span>
                                <span className="text-sm font-medium">My Orders</span>
                            </button>
                            <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg p-3 flex flex-col items-center justify-center transition-colors">
                                <span className="text-2xl mb-2">🎁</span>
                                <span className="text-sm font-medium">Rewards</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserDetails;