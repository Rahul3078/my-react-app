import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaRegHeart } from "react-icons/fa";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import "./Services.css"


const Services = () => {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const token = localStorage.getItem("token")
    const userId = localStorage.getItem("userId")
    const navigate = useNavigate()

    // Slick slider settings
    const sliderSettings = {
        // dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        pauseOnHover: true,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1,
                    infinite: true,
                    dots: true
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    };

    async function handleAddToCart(productID, e) {
        e.stopPropagation()

        if (!token || !userId) {
            alert("Please login to add items to cart")
            navigate('/login')
            return
        }

        const data = {
            "userId": userId,
            "productId": productID
        }

        const options = {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }

        try {
            const response = await axios.post("http://157.66.191.24:4447/api/addtocart", data, options)
            // console.log("response")
            alert(response.data.message)
        } catch (err) {
            alert(err.response?.data?.message || "Failed to add to cart")
        }
    }


    async function handleAddtoWishlist(productID, e) {
        e.stopPropagation()

        if (!token || !userId) {
            alert("Please login to add items to cart")
            navigate('/login')
            return
        }

        const data = {
            "userId": userId,
            "productId": productID
        }

        const options = {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }

        try {
            const response = await axios.post("http://157.66.191.24:4447/api/addToWishlist", data, options)
            alert(response.data.message)
        } catch (err) {
            alert(err.response?.data?.message || "Failed to add to cart")
        }
    }



    async function getProducts() {
        setLoading(true)
        setError(null)

        try {
            const response = await axios.get("http://157.66.191.24:4447/api/product_getall")
            console.log(response)
            setProducts(response.data.data || [])
        } catch (err) {
            setError(err.response?.data?.message || "Failed to fetch products")
            alert(err.response?.data?.message || "Failed to fetch products")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getProducts()
    }, [])

    const productDetails = (productId) => {
        navigate(`/productdetails/${productId}`)
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading products...</p>
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center p-8 bg-white rounded-lg shadow-md">
                    <div className="text-red-500 text-4xl mb-4">⚠️</div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Error Loading Products</h3>
                    <p className="text-gray-600 mb-4">{error}</p>
                    <button
                        onClick={getProducts}
                        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-10">
                    <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                        Our Products
                    </h1>
                    <p className="mt-2 text-lg text-gray-600">
                        Discover amazing products at great prices
                    </p>
                </div>

                {/* Products Slider */}
                {products.length === 0 ? (
                    <div className="text-center py-16 bg-white rounded-2xl shadow-sm">
                        <div className="text-gray-400 text-6xl mb-4">🛍️</div>
                        <h3 className="text-xl font-semibold text-gray-700 mb-2">No Products Available</h3>
                        <p className="text-gray-500">Check back later for new products</p>
                    </div>
                ) : (
                    <div className="mb-12">
                        <Slider {...sliderSettings}>
                            {products.map((product) => (
                                <div key={product._id} className="px-2">
                                    <div
                                        onClick={() => productDetails(product._id)}
                                        className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer transform hover:-translate-y-1 h-full"
                                    >
                                        {/* Product Image */}
                                        <div className="relative overflow-hidden bg-gray-100">
                                            <img
                                                src={`http://157.66.191.24:4447/uploads/${product.productImage}`}
                                                alt={product.productName}
                                                className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                                            />
                                            <div className="absolute top-3 right-3">
                                                <span className="px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full">
                                                    New
                                                </span>
                                            </div>
                                        </div>

                                        {/* Product Details */}
                                        <div className="p-5">
                                            <h3 className="text-lg font-semibold text-gray-900 mb-2 truncate">
                                                {product.productName}
                                            </h3>

                                            <div className="flex items-center justify-between mb-4">
                                                <span className="text-2xl font-bold text-blue-600">
                                                    ${product.productPrice}
                                                </span>
                                                <div className="flex items-center">
                                                    <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                    </svg>
                                                    <span className="ml-1 text-sm text-gray-600">4.5</span>
                                                </div>
                                            </div>

                                            <p className="text-gray-500 text-sm mb-4 line-clamp-2">
                                                {product.description || "High-quality product with great features and durability."}
                                            </p>

                                            {/* Action Buttons */}
                                            <div className="flex space-x-2">
                                                <button
                                                    onClick={(e) => handleAddToCart(product._id, e)}
                                                    className="flex-1 bg-blue-600 text-white py-2.5 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
                                                >
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                                    </svg>
                                                    <span className="text-sm">Add to Cart</span>
                                                </button>

                                                <button
                                                    onClick={(e) => handleAddtoWishlist(product._id, e)}
                                                    className="p-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                                                >
                                                    <FaRegHeart className="w-5 h-5 text-gray-600" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </Slider>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Services


// import axios from 'axios'
// import React, { useEffect, useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { FaRegHeart } from "react-icons/fa";


// const Services = () => {
//     const [products, setProducts] = useState([])
//     const [loading, setLoading] = useState(true)
//     const [error, setError] = useState(null)

//     const token = localStorage.getItem("token")
//     const userId = localStorage.getItem("userId")
//     const navigate = useNavigate()

//     async function handleAddToCart(productID, e) {
//         e.stopPropagation()

//         if (!token || !userId) {
//             alert("Please login to add items to cart")
//             navigate('/login')
//             return
//         }

//         const data = {
//             "userId": userId,
//             "productId": productID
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
//             alert(err.response?.data?.message || "Failed to add to cart")
//         }
//     }


//     async function handleAddtoWishlist(productID, e) {
//         e.stopPropagation()

//         if (!token || !userId) {
//             alert("Please login to add items to cart")
//             navigate('/login')
//             return
//         }

//         const data = {
//             "userId": userId,
//             "productId": productID
//         }

//         const options = {
//             headers: {
//                 Authorization: `Bearer ${token}`,
//             },
//         }

//         try {
//             const response = await axios.post("http://157.66.191.24:4447/api/addToWishlist", data, options)
//             alert(response.data.message)
//         } catch (err) {
//             alert(err.response?.data?.message || "Failed to add to cart")
//         }
//     }



//     async function getProducts() {
//         setLoading(true)
//         setError(null)

//         try {
//             const response = await axios.get("http://157.66.191.24:4447/api/product_getall")
//             console.log(response)
//             setProducts(response.data.data || [])
//         } catch (err) {
//             setError(err.response?.data?.message || "Failed to fetch products")
//             alert(err.response?.data?.message || "Failed to fetch products")
//         } finally {
//             setLoading(false)
//         }
//     }

//     useEffect(() => {
//         getProducts()
//     }, [])

//     const productDetails = (productId) => {
//         navigate(`/productdetails/${productId}`)
//     }

//     if (loading) {
//         return (
//             <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//                 <div className="text-center">
//                     <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
//                     <p className="mt-4 text-gray-600">Loading products...</p>
//                 </div>
//             </div>
//         )
//     }

//     if (error) {
//         return (
//             <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//                 <div className="text-center p-8 bg-white rounded-lg shadow-md">
//                     <div className="text-red-500 text-4xl mb-4">⚠️</div>
//                     <h3 className="text-xl font-semibold text-gray-800 mb-2">Error Loading Products</h3>
//                     <p className="text-gray-600 mb-4">{error}</p>
//                     <button
//                         onClick={getProducts}
//                         className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
//                     >
//                         Try Again
//                     </button>
//                 </div>
//             </div>
//         )
//     }

//     return (
//         <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
//             <div className="max-w-7xl mx-auto">
//                 {/* Header */}
//                 <div className="mb-10">
//                     <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
//                         Our Products
//                     </h1>
//                     <p className="mt-2 text-lg text-gray-600">
//                         Discover amazing products at great prices
//                     </p>
//                 </div>

//                 {/* Products Grid */}
//                 {products.length === 0 ? (
//                     <div className="text-center py-16 bg-white rounded-2xl shadow-sm">
//                         <div className="text-gray-400 text-6xl mb-4">🛍️</div>
//                         <h3 className="text-xl font-semibold text-gray-700 mb-2">No Products Available</h3>
//                         <p className="text-gray-500">Check back later for new products</p>
//                     </div>
//                 ) : (
//                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//                         {products.map((product) => (
//                             <div
//                                 key={product._id}
//                                 onClick={() => productDetails(product._id)}
//                                 className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer transform hover:-translate-y-1"
//                             >
//                                 {/* Product Image */}
//                                 <div className="relative overflow-hidden bg-gray-100">
//                                     <img
//                                         src={`http://157.66.191.24:4447/uploads/${product.productImage}`}
//                                         alt={product.productName}
//                                         className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
//                                     />
//                                     <div className="absolute top-3 right-3">
//                                         <span className="px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full">
//                                             New
//                                         </span>
//                                     </div>
//                                 </div>

//                                 {/* Product Details */}
//                                 <div className="p-5">
//                                     <h3 className="text-lg font-semibold text-gray-900 mb-2 truncate">
//                                         {product.productName}
//                                     </h3>

//                                     <div className="flex items-center justify-between mb-4">
//                                         <span className="text-2xl font-bold text-blue-600">
//                                             ${product.productPrice}
//                                         </span>
//                                         <div className="flex items-center">
//                                             <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
//                                                 <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                                             </svg>
//                                             <span className="ml-1 text-sm text-gray-600">4.5</span>
//                                         </div>
//                                     </div>

//                                     <p className="text-gray-500 text-sm mb-4 line-clamp-2">
//                                         {product.description || "High-quality product with great features and durability."}
//                                     </p>

//                                     {/* Action Buttons */}
//                                     <div className="flex space-x-3 relative">

//                                         <button
//                                             onClick={(e) => handleAddToCart(product._id, e)}
//                                             className="flex-1 bg-blue-600 text-white py-2.5 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
//                                         >
//                                             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
//                                             </svg>
//                                             <span>Add to Cart</span>
//                                         </button>
//                                         <br />

//                                         <div className='absolute bottom-96 right-55'>
//                                             <button
//                                                 onClick={(e) => handleAddtoWishlist(product._id, e)}
//                                                 className="flex-1 bg-blue-600 text-white py-2.5 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
//                                             >

//                                                 <svg className="w-0 h-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
//                                                 </svg>
//                                                 <span><FaRegHeart />
//                                                 </span>


//                                             </button>
//                                         </div>

//                                         <button
//                                             onClick={() => productDetails(product._id)}
//                                             className="px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
//                                         >
//                                             View
//                                         </button>
//                                     </div>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 )}

//                 {/* Footer Info */}
//                 <div className="mt-12 pt-8 border-t border-gray-200">
//                     <div className="text-center">
//                         <p className="text-gray-600">
//                             Showing <span className="font-semibold">{products.length}</span> products
//                         </p>
//                         <p className="text-sm text-gray-500 mt-2">
//                             Free shipping on orders over $50 • 30-day return policy
//                         </p>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     )
// }

// export default Services