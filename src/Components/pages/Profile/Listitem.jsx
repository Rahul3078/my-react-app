import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Listitem = ({ list }) => {
    const [wishlist, setWishlist] = useState([]);
    // const [cart, addcart] = useState([])

    const userId = localStorage.getItem("userId");
    const token = localStorage.getItem("token");

    const getData = async () => {
        try {
            const result = await axios.get(
                `http://157.66.191.24:4447/api/getWishlist?userId=${userId}`,

                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            console.log(result)
            setWishlist(result.data.data);
        }

        catch (error) {
            console.log("error", error);
        }

    };

    useEffect(() => {
        getData();
    }, []);
    async function handleDelete(e, productID) {
        e.stopPropagation();
        // alert("button click")
        try {
            await axios.delete(
                "http://157.66.191.24:4447/api/removeWishlistItem?userId", {
                data: {
                    "userId": userId,
                    "productId": productID
                }
                ,
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
            ).then((result) => {
                alert(result.data.message)
            }).catch((err) => {
                alert(err.data.message)
            });


            getData();


        }

        catch (error) {
            console.log("Remove wishlist faild api ", error)
        }




    }
    let navigate = useNavigate();
    async function handleAddToCart(productId, e) {
        e.stopPropagation()

        if (!token || !userId) {
            alert("Please login to add items to cart")
            navigate('/login')
            return
        }

        const data = {
            "userId": userId,
            "productId": productId
        }

        const options = {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }

        try {
            const response = await axios.post("http://157.66.191.24:4447/api/addtocart", data, options)
            console.log("response")
            alert(response.data.message)
        } catch (err) {
            alert("error", err.response?.data?.message || "Failed to add to cart")
        }
    }




    return (
        <div className="min-h-screen bg-gray-100 p-6">
            {/* Page Title */}
            <h1 className="text-3xl font-bold text-gray-800 mb-6">
                My Wishlist ❤️
            </h1>

            {/* Empty Wishlist */}
            {wishlist.length === 0 ? (
                <div className="text-center mt-20">
                    <p className="text-xl text-gray-500">
                        Your wishlist is empty 😔
                    </p>
                    <p className="text-gray-400 mt-2">
                        Start adding products you love!
                    </p>
                </div>
            ) : (
                /* Wishlist Grid */
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {wishlist.map((item) => (
                        <div
                            key={item._id}
                            className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 p-4"
                        >
                            {/* Product Image */}
                            <div className="w-full h-40 flex items-center justify-center overflow-hidden rounded-lg">
                                <img
                                    src={`http://157.66.191.24:4447/uploads/${item.productId.productImage}`}
                                    alt="product"
                                    className="h-full object-contain"
                                />
                            </div>

                            {/* Product Info */}
                            <div className="mt-4 space-y-1">
                                <h2 className="text-lg font-semibold text-gray-800">
                                    {item.productId.productName}
                                </h2>

                                <p className="text-sm text-gray-500 line-clamp-2">
                                    {item.productId.productDescription}
                                </p>

                                <div className="flex items-center justify-between mt-2">
                                    <span className="text-xl font-bold text-green-600">
                                        ₹{item.productId.productPrice}
                                    </span>

                                    <span className="text-sm text-yellow-500">
                                        ⭐ {item.productId.productRating}
                                    </span>
                                </div>

                                <p className="text-xs text-gray-400 mt-1">
                                    Added on: {new Date(item.createdAt).toLocaleDateString()}
                                </p>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex gap-2 mt-4">
                                <button onClick={(e) => handleAddToCart(item.productId._id, e)} className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-sm hover:bg-blue-700 transition">
                                    Add to Cart
                                </button>
                                <button onClick={(e) => handleDelete(e, item.productId._id)} className="flex-1 bg-red-100 text-red-600 py-2 rounded-lg text-sm hover:bg-red-200 transition">
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Listitem;
