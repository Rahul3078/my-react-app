import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaHeart, FaShoppingCart, FaExclamationTriangle, FaArrowLeft, FaRegHeart } from "react-icons/fa";
import { MdOutlineRemoveShoppingCart } from "react-icons/md";

const Wishlist = () => {
    const [wishlist, setWishlist] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const userId = localStorage.getItem("userId");
    const token = localStorage.getItem("token");

    // Check authentication and fetch data
    useEffect(() => {
        if (!token || !userId) {
            setLoading(false);
            setError("Please login to view your wishlist");
            return;
        }
        getWishlistData();
    }, []);

    const getWishlistData = async () => {
        if (!token || !userId) {
            setLoading(false);
            setError("Please login to view your wishlist");
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const result = await axios.get(
                `http://157.66.191.24:4447/api/getWishlist?userId=${userId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            // Check if wishlist is empty
            if (!result.data.data || result.data.data.length === 0) {
                setWishlist([]);
                setError("Your wishlist is empty");
            } else {
                setWishlist(result.data.data);
            }
        } catch (error) {
            console.log("Error fetching wishlist:", error);

            // Handle different error cases
            if (error.response?.status === 401) {
                localStorage.removeItem("token");
                localStorage.removeItem("userId");
                setError("Session expired. Please login again.");
            } else if (error.response?.data?.message) {
                setError(error.response.data.message);
            } else {
                setError("Failed to load wishlist. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    async function handleDelete(e, productID) {
        e.stopPropagation();

        if (!token || !userId) {
            alert("Please login first");
            navigate('/login');
            return;
        }

        if (!confirm("Are you sure you want to remove this item from your wishlist?")) {
            return;
        }

        try {
            const result = await axios.delete(
                "http://157.66.191.24:4447/api/removeWishlistItem",
                {
                    data: {
                        userId: userId,
                        productId: productID
                    },
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            alert(result.data.message || "Item removed from wishlist");
            // Refresh wishlist data
            getWishlistData();
        } catch (error) {
            console.log("Remove wishlist failed:", error);

            if (error.response?.status === 401) {
                localStorage.removeItem("token");
                localStorage.removeItem("userId");
                alert("Session expired. Please login again.");
                navigate('/login');
            } else {
                alert(error.response?.data?.message || "Failed to remove item");
            }
        }
    }

    async function handleAddToCart(productId, e) {
        e.stopPropagation();

        if (!token || !userId) {
            alert("Please login to add items to cart");
            navigate('/login');
            return;
        }

        const data = {
            userId: userId,
            productId: productId
        };

        const options = {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        };

        try {
            const response = await axios.post(
                "http://157.66.191.24:4447/api/addtocart",
                data,
                options
            );
            alert(response.data.message || "Item added to cart successfully!");
        } catch (err) {
            alert(err.response?.data?.message || "Failed to add to cart");

            if (err.response?.status === 401) {
                localStorage.removeItem("token");
                localStorage.removeItem("userId");
                navigate('/login');
            }
        }
    }

    const handleViewProduct = (productId) => {
        navigate(`/productdetails/${productId}`);
    };

    // Loading State
    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading your wishlist...</p>
                </div>
            </div>
        );
    }

    // Not Logged In State
    if (!token || !userId) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-pink-50 to-white flex items-center justify-center p-4">
                <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
                    <div className="w-24 h-24 bg-gradient-to-r from-pink-100 to-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <FaHeart className="text-4xl text-pink-500" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">
                        Wishlist Locked
                    </h2>
                    <p className="text-gray-600 mb-8">
                        Please login to save items to your wishlist and access your favorites.
                    </p>
                    <div className="space-y-4">
                        <button
                            onClick={() => navigate('/login')}
                            className="w-full bg-gradient-to-r from-pink-600 to-red-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-pink-700 hover:to-red-700 transition-all transform hover:scale-105 shadow-lg"
                        >
                            Login to Continue
                        </button>
                        <button
                            onClick={() => navigate('/')}
                            className="w-full border-2 border-gray-300 text-gray-700 py-3 px-6 rounded-lg font-medium hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                        >
                            <FaArrowLeft /> Back to Home
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    // Empty Wishlist State
    if (error === "Your wishlist is empty" || wishlist.length === 0) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-pink-50 to-white py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
                        <div className="p-8 md:p-12 text-center">
                            <div className="w-32 h-32 bg-gradient-to-r from-pink-100 to-red-100 rounded-full flex items-center justify-center mx-auto mb-8">
                                <MdOutlineRemoveShoppingCart className="text-6xl text-pink-400" />
                            </div>
                            <h1 className="text-4xl font-bold text-gray-900 mb-4">
                                Your Wishlist is Empty
                            </h1>
                            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                                Start collecting items you love! Click the heart icon on any product to add it here.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <button
                                    onClick={() => navigate('/')}
                                    className="inline-flex items-center justify-center px-8 py-3 bg-gradient-to-r from-pink-600 to-red-600 text-white font-bold rounded-lg hover:from-pink-700 hover:to-red-700 transition-all transform hover:scale-105 shadow-lg"
                                >
                                    <FaShoppingCart className="mr-2" />
                                    Start Shopping
                                </button>
                                <button
                                    onClick={() => navigate('/')}
                                    className="inline-flex items-center justify-center px-8 py-3 border-2 border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
                                >
                                    <FaArrowLeft className="mr-2" />
                                    Back to Home
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // Error State (other than empty wishlist)
    if (error) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
                <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8 text-center">
                    <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <FaExclamationTriangle className="text-3xl text-red-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">
                        Something Went Wrong
                    </h2>
                    <p className="text-red-600 bg-red-50 p-4 rounded-lg mb-6">
                        {error}
                    </p>
                    <div className="space-y-3">
                        <button
                            onClick={getWishlistData}
                            className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                        >
                            Try Again
                        </button>
                        <button
                            onClick={() => navigate('/')}
                            className="w-full border border-gray-300 text-gray-700 py-3 px-6 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                        >
                            Go to Homepage
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    // Main Wishlist Content
    return (
        <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-10 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-pink-500 to-red-500 rounded-full mb-4">
                        <FaHeart className="text-2xl text-white" />
                    </div>
                    <h1 className="text-4xl font-bold text-gray-900 mb-2">
                        My Wishlist
                    </h1>
                    <p className="text-gray-600 text-lg">
                        You have {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved
                    </p>
                </div>

                {/* Wishlist Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {wishlist.map((item) => (
                        <div
                            key={item._id}
                            className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-pink-200"
                        >
                            {/* Product Image */}
                            <div
                                onClick={() => handleViewProduct(item.productId._id)}
                                className="relative overflow-hidden cursor-pointer"
                            >
                                <img
                                    src={`http://157.66.191.24:4447/uploads/${item.productId.productImage}`}
                                    alt={item.productId.productName}
                                    className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute top-4 right-4">
                                    <span className="px-3 py-1 bg-pink-600 text-white text-xs font-bold rounded-full">
                                        SAVED
                                    </span>
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                                    <p className="text-white text-sm">
                                        Added {new Date(item.createdAt).toLocaleDateString()}
                                    </p>
                                </div>
                            </div>

                            {/* Product Info */}
                            <div className="p-5">
                                <h3
                                    onClick={() => handleViewProduct(item.productId._id)}
                                    className="text-lg font-bold text-gray-900 mb-2 hover:text-pink-600 transition-colors cursor-pointer truncate"
                                >
                                    {item.productId.productName}
                                </h3>

                                <p className="text-gray-500 text-sm mb-4 line-clamp-2">
                                    {item.productId.productDescription || "No description available"}
                                </p>

                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-2xl font-bold text-gray-900">
                                        ₹{item.productId.productPrice?.toLocaleString()}
                                    </span>
                                    <div className="flex items-center bg-yellow-50 px-3 py-1 rounded-full">
                                        <span className="text-yellow-500">★</span>
                                        <span className="ml-1 text-sm font-medium">
                                            {item.productId.productRating || "4.5"}
                                        </span>
                                    </div>
                                </div>

                                {/* Stock Status */}
                                <div className="mb-4">
                                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${item.productId.productStock > 10
                                        ? 'bg-green-100 text-green-800'
                                        : item.productId.productStock > 0
                                            ? 'bg-yellow-100 text-yellow-800'
                                            : 'bg-red-100 text-red-800'
                                        }`}>
                                        <span className={`w-2 h-2 rounded-full mr-2 ${item.productId.productStock > 10
                                            ? 'bg-green-500'
                                            : item.productId.productStock > 0
                                                ? 'bg-yellow-500'
                                                : 'bg-red-500'
                                            }`}></span>
                                        {item.productId.productStock > 10
                                            ? 'In Stock'
                                            : item.productId.productStock > 0
                                                ? 'Low Stock'
                                                : 'Out of Stock'
                                        }
                                    </span>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex space-x-3">
                                    <button
                                        onClick={() => handleViewProduct(item.productId._id)}
                                        className="flex-1 border-2 border-gray-300 text-gray-700 py-2.5 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                                    >
                                        View Details
                                    </button>
                                    <button
                                        onClick={(e) => handleDelete(e, item.productId._id)}
                                        className="px-4 py-2.5 border-2 border-red-200 text-red-600 rounded-lg font-medium hover:bg-red-50 transition-colors"
                                        title="Remove from wishlist"
                                    >
                                        <span className="sr-only">Remove</span>
                                        <FaRegHeart className="text-sm" />
                                    </button>
                                </div>

                                {/* Add to Cart Button */}
                                <button
                                    onClick={(e) => handleAddToCart(item.productId._id, e)}
                                    className="w-full mt-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-lg font-bold hover:from-blue-700 hover:to-indigo-700 transition-all transform hover:scale-105 shadow-md flex items-center justify-center gap-2"
                                >
                                    <FaShoppingCart />
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Footer */}
                <div className="mt-12 pt-8 border-t border-gray-200 text-center">
                    <p className="text-gray-600">
                        Items in your wishlist are saved for 30 days
                    </p>
                    <div className="mt-4">
                        <button
                            onClick={() => navigate('/')}
                            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium"
                        >
                            <FaShoppingCart />
                            Continue Shopping
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Wishlist;


// import axios from "axios";
// import React, { useEffect, useState } from "react";
// import { data, useNavigate } from "react-router-dom";

// const Wishlist = ({ list }) => {
//     const [wishlist, setWishlist] = useState([]);
//     // const [cart, addcart] = useState([])

//     const userId = localStorage.getItem("userId");
//     const token = localStorage.getItem("token");

//     const getData = async () => {
//         try {
//             const result = await axios.get(
//                 `http://157.66.191.24:4447/api/getWishlist?userId=${userId}`,

//                 {
//                     headers: {
//                         Authorization: `Bearer ${token}`,
//                     },
//                 }
//             );
//             console.log(result)
//             setWishlist(result.data.data);
//         }

//         catch (error) {
//             console.log("error", error);
//         }

//     };

//     useEffect(() => {
//         getData();
//     }, []);
//     async function handleDelete(e, productID) {
//         e.stopPropagation();
//         // alert("button click")
//         try {
//             await axios.delete(
//                 "http://157.66.191.24:4447/api/removeWishlistItem?userId", {
//                 data: {
//                     "userId": userId,
//                     "productId": productID
//                 }
//                 ,
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                 },
//             }
//             ).then((result) => {
//                 alert(result.data.message)
//             }).catch((err) => {
//                 alert(err.data.message)
//             });


//             getData();


//         }

//         catch (error) {
//             console.log("Remove wishlist faild api ", error)
//         }




//     }
//     let navigate = useNavigate();
//     async function handleAddToCart(productId, e) {
//         e.stopPropagation()

//         if (!token || !userId) {
//             alert("Please login to add items to cart")
//             navigate('/login')
//             return
//         }

//         const data = {
//             "userId": userId,
//             "productId": productId
//         }

//         const options = {
//             headers: {
//                 Authorization: `Bearer ${token}`,
//             },
//         }

//         try {
//             const response = await axios.post("http://157.66.191.24:4447/api/addtocart", data, options)
//             console.log("response")
//             alert(response.data.message)
//         } catch (err) {
//             alert("error", err.response?.data?.message || "Failed to add to cart")
//         }
//     }


//     // async function addtocart(productId, e) {
//     //     e.stopPropagation()
//     //     const data = {
//     //         "productId": productId,
//     //         "userId": userId,

//     //     }
//     //     const options = {
//     //         headers: {
//     //             Authorization: `Bearer${token}`,
//     //         },
//     //     }

//     //     try {
//     //         const res = await axios.post("http://157.66.191.24:4447/api/addtocart", data, options)
//     //         console.log(res)

//     //         alert(res.data.message)

//     //     }

//     //     catch (error) {
//     //         alert("error", error.res.data.message);

//     //     }

//     // }


//     return (
//         <div className="min-h-screen bg-gray-100 p-6">
//             {/* Page Title */}
//             <h1 className="text-3xl font-bold text-gray-800 mb-6">
//                 My Wishlist ❤️
//             </h1>

//             {/* Empty Wishlist */}
//             {wishlist.length === 0 ? (
//                 <div className="text-center mt-20">
//                     <p className="text-xl text-gray-500">
//                         Your wishlist is empty 😔
//                     </p>
//                     <p className="text-gray-400 mt-2">
//                         Start adding products you love!
//                     </p>
//                 </div>
//             ) : (
//                 /* Wishlist Grid */
//                 <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//                     {wishlist.map((item) => (
//                         <div
//                             key={item._id}
//                             className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 p-4"
//                         >
//                             {/* Product Image */}
//                             <div className="w-full h-40 flex items-center justify-center overflow-hidden rounded-lg">
//                                 <img
//                                     src={`http://157.66.191.24:4447/uploads/${item.productId.productImage}`}
//                                     alt="product"
//                                     className="h-full object-contain"
//                                 />
//                             </div>

//                             {/* Product Info */}
//                             <div className="mt-4 space-y-1">
//                                 <h2 className="text-lg font-semibold text-gray-800">
//                                     {item.productId.productName}
//                                 </h2>

//                                 <p className="text-sm text-gray-500 line-clamp-2">
//                                     {item.productId.productDescription}
//                                 </p>

//                                 <div className="flex items-center justify-between mt-2">
//                                     <span className="text-xl font-bold text-green-600">
//                                         ₹{item.productId.productPrice}
//                                     </span>

//                                     <span className="text-sm text-yellow-500">
//                                         ⭐ {item.productId.productRating}
//                                     </span>
//                                 </div>

//                                 <p className="text-xs text-gray-400 mt-1">
//                                     Added on: {new Date(item.createdAt).toLocaleDateString()}
//                                 </p>
//                             </div>

//                             {/* Action Buttons */}
//                             <div className="flex gap-2 mt-4">
//                                 <button onClick={(e) => handleAddToCart(item.productId._id, e)} className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-sm hover:bg-blue-700 transition">
//                                     Add to Cart
//                                 </button>
//                                 <button onClick={(e) => handleDelete(e, item.productId._id)} className="flex-1 bg-red-100 text-red-600 py-2 rounded-lg text-sm hover:bg-red-200 transition">
//                                     Remove
//                                 </button>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             )}
//         </div>
//     );
// };

// export default Wishlist;
