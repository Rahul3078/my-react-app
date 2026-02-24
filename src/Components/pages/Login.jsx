import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
    let apiurl = import.meta.env.VITE_API_URL;

    const [user, setuser] = useState({
        Email: "",
        Password: "",
    });

    let navigate = useNavigate();

    async function submit(e) {
        e.preventDefault();

        let data = {
            email: user.Email,
            password: user.Password,
        };

        try {
            const result = await axios.post(`${apiurl}login`, data);
            alert(result.data.message);

            if (result.data.result) {
                localStorage.setItem("token", result.data.token);
                localStorage.setItem("userId", result.data.data._id);
                localStorage.setItem("userName", result.data.data.userName);
                localStorage.setItem("userData", JSON.stringify(result.data.data));
                setTimeout(() => {
                    navigate("/");
                }, 1000);
            }
        } catch (err) {
            alert(err.response?.data?.message || "Login failed");
        }
    }

    function handlechange(e) {
        let name = e.target.name;
        let value = e.target.value;
        setuser((values) => ({ ...values, [name]: value }));
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <form
                onSubmit={submit}
                className="bg-white w-full max-w-md rounded-xl shadow-lg p-8"
            >
                <h3 className="text-2xl font-bold text-center text-gray-800 mb-6">
                    Login to Your Account
                </h3>

                {/* Email */}
                <div className="mb-4">
                    <label className="block text-sm font-medium mb-1 text-gray-700">
                        Email
                    </label>
                    <input
                        type="email"
                        name="Email"
                        placeholder="Enter your email"
                        value={user.Email}
                        onChange={handlechange}
                        required
                        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                </div>

                {/* Password */}
                <div className="mb-4">
                    <label className="block text-sm font-medium mb-1 text-gray-700">
                        Password
                    </label>
                    <input
                        type="password"
                        name="Password"
                        placeholder="Enter your password"
                        value={user.Password}
                        onChange={handlechange}
                        required
                        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    className="w-full bg-orange-500 text-white py-2 rounded-md font-semibold hover:bg-orange-600 transition"
                >
                    Login
                </button>

                {/* Signup */}
                <p className="text-sm text-center text-gray-600 mt-4">
                    New user?{" "}
                    <Link
                        to="/signup"
                        className="text-orange-500 font-medium hover:underline"
                    >
                        Signup
                    </Link>
                </p>

                {/* Divider */}
                <div className="flex items-center my-6">
                    <hr className="flex-grow border-gray-300" />
                    <span className="px-3 text-sm text-gray-500">OR</span>
                    <hr className="flex-grow border-gray-300" />
                </div>

                {/* Social Login */}
                <div className="flex justify-between gap-3">
                    <button
                        type="button"
                        className="w-full border py-2 rounded-md hover:bg-gray-100"
                    >
                        Google
                    </button>
                    <button
                        type="button"
                        className="w-full border py-2 rounded-md hover:bg-gray-100"
                    ><link rel="stylesheet" href="<Services limit={8} />" />
                        Facebook

                    </button>
                    <button
                        type="button"
                        className="w-full border py-2 rounded-md hover:bg-gray-100"
                    >
                        Instagram
                    </button>
                </div>
            </form >
        </div >
    );
};

export default Login;
