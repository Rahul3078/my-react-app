import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Catogory = () => {
    const [product, setProduct] = useState([])

    async function getdata() {
        try {
            const res = await axios.get("http://157.66.191.24:4447/api/getAllCategories")
            console.log(res)
            setProduct(res.data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getdata()
    }, [])

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4">
            {/* Page Heading */}
            <div className="max-w-7xl mx-auto mb-8 flex items-center justify-between">
                <h1 className="text-3xl font-bold text-gray-800">
                    Shop by Category
                </h1>


            </div>

            {/* Category Grid */}
            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {product.map((item, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-xl shadow-sm hover:shadow-lg transition p-6 cursor-pointer border border-gray-100"
                    >
                        {/* Icon Placeholder */}
                        <div className="w-12 h-12 flex items-center justify-center bg-blue-100 text-blue-600 rounded-full mb-4 text-xl font-bold">
                            {item.categoryName?.charAt(0)}
                        </div>

                        <h2 className="text-lg font-semibold text-gray-800 mb-2">
                            {item.categoryName}
                        </h2>

                        <p className="text-sm text-gray-500 line-clamp-3">
                            {item.description || "No description available"}
                        </p>

                        <button className="mt-4 text-blue-600 text-sm font-medium hover:underline">
                            Explore →
                        </button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Catogory
