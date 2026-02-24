// src/components/profile/UpdateProfile.jsx
import axios from 'axios';
import React, { useState } from 'react';

const UpdateProfile = ({ user, onUpdate }) => {
    const [formData, setFormData] = useState({
        name: user.userName || '',  // Changed from user.name to user.userName
        email: user.email || '',

    });

    let userId = localStorage.getItem("userId");
    let token = localStorage.getItem("token");

    const [avatar, setAvatar] = useState(null);
    const [avatarPreview, setAvatarPreview] = useState(
        user.productImage ? `http://157.66.191.24:4447/uploads/${user.productImage}` : 'https://via.placeholder.com/150'
    );
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setAvatar(file);
            // Create preview URL
            const previewUrl = URL.createObjectURL(file);
            setAvatarPreview(previewUrl);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);

        let fd = new FormData();
        fd.append("userId", userId);
        fd.append("userName", formData.name);
        fd.append("email", formData.email);

        if (avatar) {
            fd.append("profileImage", avatar);
        }

        const options = {
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'multipart/form-data',
            },
        };

        try {
            const res = await axios.put("http://157.66.191.24:4447/api/updateUserProfile", fd, options);
            console.log(res);

            if (res.data.result === "true") {
                setShowSuccess(true);
                onUpdate(); // Call parent function to refresh data
                alert(res.data.message)
                // Hide success message after 3 seconds
                setTimeout(() => {
                    setShowSuccess(false);
                }, 3000);
            } else {
                setError(res.data.message || 'Update failed');
            }
        } catch (error) {
            console.log(error);
            setError(error.response?.data?.message || 'An error occurred');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleReset = () => {
        setFormData({
            name: user.userName || '',
            email: user.email || ''

        });
        setAvatar(null);
        setAvatarPreview(user.productImage ? `http://157.66.191.24:4447/uploads/${user.productImage}` : 'https://via.placeholder.com/150');
        setError(null);
        setShowSuccess(false);
    };

    return (
        <div className="max-w-4xl mx-auto">
            {/* Success Message */}
            {showSuccess && (
                <div className="mb-8 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center animate-fade-in">
                    <span className="text-2xl mr-3">✅</span>
                    <div>
                        <p className="font-semibold text-green-800">Profile updated successfully!</p>
                        <p className="text-sm text-green-600">Your changes have been saved.</p>
                    </div>
                </div>
            )}

            {/* Error Message */}
            {error && (
                <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center">
                    <span className="text-2xl mr-3">❌</span>
                    <div>
                        <p className="font-semibold text-red-800">Error</p>
                        <p className="text-sm text-red-600">{error}</p>
                    </div>
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
                {/* Profile Picture Section */}
                <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-8">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Profile Picture</h2>
                    <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                        <div className="relative">
                            <div className="w-40 h-40 rounded-2xl overflow-hidden border-4 border-white shadow-xl">
                                <img
                                    src={avatarPreview}
                                    alt="Profile"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <label className="absolute bottom-0 right-0 bg-blue-600 text-white p-3 rounded-full cursor-pointer hover:bg-blue-700 shadow-lg">
                                <span className="text-xl">📷</span>
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={handleAvatarChange}
                                />
                            </label>
                        </div>
                        <div className="flex-1">
                            <h3 className="text-lg font-semibold text-gray-800 mb-3">Update your photo</h3>
                            <p className="text-gray-600 mb-6">
                                Upload a new profile picture. Recommended size: 400x400 pixels. JPG, PNG, or GIF formats accepted.
                            </p>
                            <div className="flex flex-wrap gap-3">
                                <label className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium cursor-pointer">
                                    Upload New Photo
                                    <input
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={handleAvatarChange}
                                    />
                                </label>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setAvatar(null);
                                        setAvatarPreview(user.productImage ? `http://157.66.191.24:4447/uploads/${user.productImage}` : 'https://via.placeholder.com/150');
                                    }}
                                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
                                >
                                    Reset to Default
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Personal Information */}
                <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-8">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Personal Information</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Full Name *
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Enter your full name"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Email Address *
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="your.email@example.com"
                            />
                        </div>


                    </div>
                </div>

                {/* Form Actions */}
                <div className="flex flex-col sm:flex-row justify-between gap-4 pt-6 border-t border-gray-200">
                    <div className="space-y-2">
                        <p className="text-sm text-gray-500">
                            Fields marked with * are required
                        </p>
                        <p className="text-sm text-gray-500">
                            Last updated: {new Date().toLocaleDateString()}
                        </p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button
                            type="button"
                            onClick={handleReset}
                            className="px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors"
                        >
                            Reset Changes
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`px-8 py-3 rounded-lg font-medium text-white flex items-center justify-center ${isSubmitting
                                ? 'bg-blue-400 cursor-not-allowed'
                                : 'bg-blue-600 hover:bg-blue-700'
                                }`}
                        >
                            {isSubmitting ? (
                                <>
                                    <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white mr-3"></div>
                                    Saving Changes...
                                </>
                            ) : (
                                'Save Changes'
                            )}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default UpdateProfile;