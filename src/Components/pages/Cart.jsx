import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaShoppingCart } from 'react-icons/fa'
import { IoMdAddCircle } from "react-icons/io"
import { IoIosRemoveCircle } from "react-icons/io"
import { CiCircleRemove } from "react-icons/ci"

const Cart = () => {
    const [cart, setCart] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const navigate = useNavigate()

    const userId = localStorage.getItem("userId")
    const token = localStorage.getItem("token")

    // Check if user is authenticated
    useEffect(() => {
        if (!token || !userId) {
            setLoading(false)
            setError("Please login first")
            return
        }
        getCartData()
    }, [])

    const getCartData = async () => {
        if (!token || !userId) {
            setLoading(false)
            setError("Please login first")
            return
        }

        setLoading(true)
        setError(null)

        try {
            const result = await axios.get(
                `http://157.66.191.24:4447/api/getcartproductbyid?userId=${userId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            )
            console.log(result)
            // Check if cart is empty
            if (!result.data.products || result.data.products.length === 0) {
                setCart([])
                setError("Your cart is empty")
            } else {
                setCart(result.data.products)
            }
        } catch (error) {
            console.log("Error fetching cart:", error)
            setError(error.response?.data?.message || "Failed to load cart")

            // If unauthorized, redirect to login
            if (error.response?.status === 401) {
                localStorage.removeItem("token")
                localStorage.removeItem("userId")
                setError("Session expired. Please login again.")
            }
        } finally {
            setLoading(false)
        }
    }

    async function handleRemove(e, productID) {
        e.stopPropagation()

        if (!token || !userId) {
            alert("Please login first")
            navigate('/login')
            return
        }

        try {
            const res = await axios.delete(
                "http://157.66.191.24:4447/api/removeFromCart",
                {
                    data: {
                        userId: userId,
                        productId: productID
                    },
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            )

            alert(res?.data?.message || "Product removed from cart")
            // Update cart data
            await getCartData()
        } catch (err) {
            alert(err.response?.data?.message || "Failed to remove item")

            // If unauthorized, redirect to login
            if (err.response?.status === 401) {
                localStorage.removeItem("token")
                localStorage.removeItem("userId")
                navigate('/login')
            }
        }
    }

    const updateQuantity = async (productId, newQuantity, e) => {
        if (e) e.stopPropagation()

        if (!token || !userId) {
            alert("Please login first")
            navigate('/login')
            return
        }

        // Find the product in cart
        const productIndex = cart.findIndex(item => item._id === productId)
        if (productIndex === -1) return

        // Ensure quantity is within valid range (1 to productStock)
        const product = cart[productIndex]
        if (newQuantity < 1) newQuantity = 1
        if (newQuantity > product.productStock) newQuantity = product.productStock

        // Update local state first for immediate UI feedback
        const updatedCart = [...cart]
        updatedCart[productIndex] = {
            ...updatedCart[productIndex],
            productQuantity: newQuantity
        }
        setCart(updatedCart)

        // Send update to API
        const data = {
            userId: userId,
            productId: productId,
            quantity: newQuantity
        }

        const options = {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }

        try {
            await axios.put("http://157.66.191.24:4447/api/updateQuantity", data, options)
        } catch (err) {
            alert(err.response?.data?.message || "Failed to update quantity")

            // If unauthorized, redirect to login
            if (err.response?.status === 401) {
                localStorage.removeItem("token")
                localStorage.removeItem("userId")
                navigate('/login')
            } else {
                // Revert to original data on error
                getCartData()
            }
        }
    }

    const handleIncrease = (productId, currentQuantity, e) => {
        e.stopPropagation()
        const newQuantity = currentQuantity + 1
        updateQuantity(productId, newQuantity, e)
    }

    const handleDecrease = (productId, currentQuantity, e) => {
        e.stopPropagation()
        if (currentQuantity > 1) {
            const newQuantity = currentQuantity - 1
            updateQuantity(productId, newQuantity, e)
        }
    }

    const calculateProductTotal = (price, quantity) => {
        return price * quantity
    }

    const calculateCartTotal = () => {
        return cart.reduce((total, item) => total + (item.productPrice * item.productQuantity), 0)
    }

    // Loading state
    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading cart...</p>
                </div>
            </div>
        )
    }

    // Not logged in state
    if (!token || !userId) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-md w-full space-y-8 text-center">
                    <div className="bg-white p-8 rounded-2xl shadow-lg">
                        <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-red-100">
                            <FaShoppingCart className="h-12 w-12 text-red-600" />
                        </div>
                        <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
                            Please Login First
                        </h2>
                        <p className="mt-2 text-sm text-gray-600">
                            You need to be logged in to view your cart
                        </p>
                        <div className="mt-8">
                            <button
                                onClick={() => navigate('/login')}
                                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                            >
                                Go to Login
                            </button>
                        </div>
                        <div className="mt-4">
                            <button
                                onClick={() => navigate('/')}
                                className="text-blue-600 hover:text-blue-800 font-medium"
                            >
                                ← Back to Home
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    // Empty cart state
    if (error === "Your cart is empty" || cart.length === 0) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-md w-full space-y-8 text-center">
                    <div className="bg-white p-8 rounded-2xl shadow-lg">
                        <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-yellow-100">
                            <FaShoppingCart className="h-12 w-12 text-yellow-600" />
                        </div>
                        <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
                            Your Cart is Empty
                        </h2>
                        <p className="mt-2 text-sm text-gray-600">
                            Looks like you haven't added any products to your cart yet.
                        </p>
                        <div className="mt-8">
                            <button
                                onClick={() => navigate('/')}
                                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                            >
                                Start Shopping
                            </button>
                        </div>
                        <div className="mt-4">
                            <button
                                onClick={() => navigate('/')}
                                className="text-blue-600 hover:text-blue-800 font-medium"
                            >
                                ← Back to Home
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    // Error state (other than empty cart)
    if (error) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-md w-full space-y-8 text-center">
                    <div className="bg-white p-8 rounded-2xl shadow-lg">
                        <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-red-100">
                            <div className="text-red-600 text-4xl">!</div>
                        </div>
                        <h2 className="mt-6 text-2xl font-bold text-gray-900">
                            Oops! Something went wrong
                        </h2>
                        <p className="mt-2 text-sm text-red-600 bg-red-50 p-3 rounded-md">
                            {error}
                        </p>
                        <div className="mt-8 space-y-4">
                            <button
                                onClick={getCartData}
                                className="w-full py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                            >
                                Try Again
                            </button>
                            <button
                                onClick={() => navigate('/')}
                                className="w-full py-3 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                            >
                                Go to Home
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    // Main cart content
    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
                    <p className="text-gray-600 mt-2">
                        You have {cart.length} {cart.length === 1 ? 'item' : 'items'} in your cart
                    </p>
                </div>

                {/* Cart Table */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-gray-200">
                                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Sr</th>
                                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Image</th>
                                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Name</th>
                                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Price</th>
                                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Quantity</th>
                                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Total</th>
                                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Stock</th>
                                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {cart.map((data, index) => (
                                    <tr key={data._id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                        <td className="py-4 px-6">
                                            <div className="flex items-center">
                                                <div className="flex-shrink-0 w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center mr-4">
                                                    <span className="text-blue-500">{index + 1}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6">
                                            <div className="flex items-center">
                                                <img
                                                    src={`http://157.66.191.24:4447/uploads/${data.productImage}`}
                                                    style={{ width: "100px", height: "70px" }}
                                                    alt={data.productName}
                                                    className="rounded-lg object-cover"
                                                />
                                            </div>
                                        </td>
                                        <td className="py-4 px-6">
                                            <p className="text-gray-900 font-medium">{data.productName}</p>
                                        </td>
                                        <td className="py-4 px-6">
                                            <p className="text-gray-900 font-medium">
                                                ₹{data.productPrice.toLocaleString()}
                                            </p>
                                        </td>
                                        <td className="py-4 px-6">
                                            <div className="flex items-center space-x-2">
                                                <button
                                                    onClick={(e) => handleDecrease(data._id, data.productQuantity, e)}
                                                    className="text-red-500 hover:text-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                                    disabled={data.productQuantity <= 1}
                                                >
                                                    <IoIosRemoveCircle size={24} />
                                                </button>
                                                <span className="text-gray-900 font-medium min-w-[30px] text-center">
                                                    {data.productQuantity}
                                                </span>
                                                <button
                                                    onClick={(e) => handleIncrease(data._id, data.productQuantity, e)}
                                                    className="text-green-500 hover:text-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                                    disabled={data.productQuantity >= data.productStock}
                                                >
                                                    <IoMdAddCircle size={24} />
                                                </button>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6">
                                            <p className="text-gray-900 font-medium">
                                                ₹{calculateProductTotal(data.productPrice, data.productQuantity).toLocaleString()}
                                            </p>
                                        </td>
                                        <td className="py-4 px-6">
                                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${data.productStock > 10 ? 'bg-green-100 text-green-800' :
                                                data.productStock > 0 ? 'bg-yellow-100 text-yellow-800' :
                                                    'bg-red-100 text-red-800'
                                                }`}>
                                                {data.productStock} in stock
                                            </span>
                                        </td>
                                        <td className="py-4 px-6">
                                            <button
                                                onClick={(e) => handleRemove(e, data._id)}
                                                className="text-red-600 hover:text-red-800 transition-colors p-2 rounded-lg hover:bg-red-50"
                                                title="Remove from cart"
                                            >
                                                <CiCircleRemove size={24} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {/* Cart Summary */}
                        <div className="p-6 border-t border-gray-200">
                            <div className="flex justify-between items-center">
                                <div>
                                    <button
                                        onClick={() => navigate('/')}
                                        className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-2"
                                    >
                                        ← Continue Shopping
                                    </button>
                                </div>
                                <div className="text-right space-y-2">
                                    <p className="text-lg text-gray-600">
                                        Subtotal ({cart.length} items):
                                        <span className="ml-2 text-2xl font-bold text-gray-900">
                                            ₹{calculateCartTotal().toLocaleString()}
                                        </span>
                                    </p>
                                    <p className="text-sm text-gray-500">
                                        Shipping and taxes calculated at checkout
                                    </p>
                                    <button
                                        onClick={() => alert('Proceed to checkout - This feature is under development')}
                                        className="mt-4 bg-blue-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
                                    >
                                        Proceed to Checkout
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Cart


// import axios from 'axios'
// import React, { useEffect, useState } from 'react'
// import { FaBeer } from 'react-icons/fa';
// import { IoMdAddCircle } from "react-icons/io";
// import { IoIosRemoveCircle } from "react-icons/io";
// import { CiCircleRemove } from "react-icons/ci";


// const Cart = () => {


//     const [Cart, setCart] = useState([]);
//     let userId = localStorage.getItem("userId")
//     let token = localStorage.getItem("token")

//     const getdata = async () => {
//         try {
//             const result = await axios.get(`http://157.66.191.24:4447/api/getcartproductbyid?userId=${userId}`)
//             setCart(result.data.products)
//         } catch (error) {
//             console.log("error", error)
//         }
//     }

//     useEffect(() => {
//         getdata()
//     }, [0])


//     async function handleRemove(e, productID) {
//         e.stopPropagation()

//         try {
//             const res = await axios.delete(
//                 "http://157.66.191.24:4447/api/removeFromCart ", {
//                 data: {
//                     "userId": userId,
//                     "productId": productID
//                 }
//                 ,
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                 },
//             }

//             )
//             console.log(res)
//             alert(res?.data?.message || "Cart product delete success full")
//             getdata()
//         } catch (err) {
//             alert(err.response?.data?.message)
//         }

//     }
//     const updateQuantity = async (productId, newQuantity, e) => {
//         if (e) e.stopPropagation()

//         // Find the product in cart
//         const productIndex = Cart.findIndex(item => item._id === productId)
//         if (productIndex === -1) return

//         // Ensure quantity is within valid range (1 to productStock)
//         const product = Cart[productIndex]
//         if (newQuantity < 1) newQuantity = 1
//         if (newQuantity > product.productStock) newQuantity = product.productStock

//         // Update local state first for immediate UI feedback
//         const updatedCart = [...Cart]
//         updatedCart[productIndex] = {
//             ...updatedCart[productIndex],
//             productQuantity: newQuantity
//         }
//         setCart(updatedCart)

//         // Send update to API
//         const data = {
//             "userId": userId,
//             "productId": productId,
//             "quantity": newQuantity
//         }

//         const options = {
//             headers: {
//                 Authorization: `Bearer ${token}`,
//             },
//         }

//         try {
//             const response = await axios.put("http://157.66.191.24:4447/api/updateQuantity", data, options)
//             console.log(response.data.message)


//         } catch (err) {
//             alert(err.response?.data?.message || "Failed to update quantity")
//             getdata()
//         }
//     }

//     // Increase quantity handler
//     const handleIncrease = (productId, currentQuantity, e) => {
//         e.stopPropagation()
//         const newQuantity = currentQuantity + 1
//         updateQuantity(productId, newQuantity, e)
//     }

//     // Decrease quantity handler
//     const handleDecrease = (productId, currentQuantity, e) => {
//         e.stopPropagation()
//         if (currentQuantity > 1) {
//             const newQuantity = currentQuantity - 1
//             updateQuantity(productId, newQuantity, e)
//         }
//     }

//     // Calculate total price for a product
//     const calculateProductTotal = (price, quantity) => {
//         return price * quantity
//     }

//     return (
//         <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
//             <div className="overflow-x-auto">
//                 <table className="w-full">
//                     <thead>
//                         <tr className="border-b border-gray-200">
//                             <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Sr</th>
//                             <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Image</th>
//                             <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Name</th>
//                             <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Price</th>
//                             <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Quantity</th>
//                             <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Total</th>
//                             <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Stock</th>
//                             <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Action</th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {Cart.map((data, index) => (
//                             <tr key={data._id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
//                                 <td className="py-4 px-6">
//                                     <div className="flex items-center">
//                                         <div className="flex-shrink-0 w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center mr-4">
//                                             <span className="text-blue-500">{index + 1}</span>
//                                         </div>
//                                     </div>
//                                 </td>
//                                 <td className="py-4 px-6">
//                                     <div className="flex items-center">
//                                         <img
//                                             src={`http://157.66.191.24:4447/uploads/${data.productImage}`}
//                                             style={{ width: "100px", height: "70px" }}
//                                             alt={data.productName}
//                                             className="rounded-lg"
//                                         />
//                                     </div>
//                                 </td>
//                                 <td className="py-4 px-6">
//                                     <p className="text-gray-900 font-medium">{data.productName}</p>
//                                 </td>
//                                 <td className="py-4 px-6">
//                                     <p className="text-gray-900 font-medium">
//                                         ₹{data.productPrice.toLocaleString()}
//                                     </p>
//                                 </td>
//                                 <td className="py-4 px-6">
//                                     <div className="flex items-center space-x-2">
//                                         <button
//                                             onClick={(e) => handleDecrease(data._id, data.productQuantity, e)}
//                                             className="text-red-500 hover:text-red-700 transition-colors"
//                                             disabled={data.productQuantity <= 1}
//                                         >
//                                             <IoIosRemoveCircle size={24} />
//                                         </button>
//                                         <span className="text-gray-900 font-medium min-w-[30px] text-center">
//                                             {data.productQuantity}
//                                         </span>
//                                         <button
//                                             onClick={(e) => handleIncrease(data._id, data.productQuantity, e)}
//                                             className="text-green-500 hover:text-green-700 transition-colors"
//                                             disabled={data.productQuantity >= data.productStock}
//                                         >
//                                             <IoMdAddCircle size={24} />
//                                         </button>
//                                     </div>
//                                 </td>
//                                 <td className="py-4 px-6">
//                                     <p className="text-gray-900 font-medium">
//                                         ₹{calculateProductTotal(data.productPrice, data.productQuantity).toLocaleString()}
//                                     </p>
//                                 </td>
//                                 <td className="py-4 px-6">
//                                     <p className="text-gray-900 font-medium">{data.productStock}</p>
//                                 </td>
//                                 <td className="py-4 px-6">
//                                     <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
//                                         <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
//                                         <button onClick={(e) => handleRemove(e, data._id)} style={{ padding: "10px" }}> <CiCircleRemove /></button>
//                                     </span>
//                                 </td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>

//                 {/* Optional: Add cart total summary */}
//                 {Cart.length > 0 && (
//                     <div className="p-6 border-t border-gray-200">
//                         <div className="flex justify-end">
//                             <div className="text-right">
//                                 <p className="text-lg font-semibold text-gray-900">
//                                     Cart Total: ₹{Cart.reduce((total, item) =>
//                                         total + (item.productPrice * item.productQuantity), 0
//                                     ).toLocaleString()}
//                                 </p>
//                             </div>
//                         </div>
//                     </div>
//                 )}
//             </div>
//         </div>
//     )
// }

// export default Cart