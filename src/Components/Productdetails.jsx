import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const Productdetails = () => {
    const [Product, setProduct] = useState(null)
    const [RelatedProduct, setRelatedProduct] = useState([])
    let { id } = useParams()

    async function getDetails() {
        try {
            const res = await axios.post(
                "http://157.66.191.24:4447/api/product_get",
                { Id: id }
            )

            setProduct(res.data.data.product)
            setRelatedProduct(res.data.data.relatedProducts)
        } catch (err) {
            alert(err.response?.data?.message)
        }
    }

    useEffect(() => {
        getDetails()
    }, [id])

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">

            {/* ===== Product Details ===== */}
            <h2 className="text-3xl font-bold mb-6">Product Details</h2>

            {Product && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white shadow-lg rounded-xl p-6">

                    {/* Image */}
                    <div className="flex justify-center">
                        <img
                            src={`http://157.66.191.24:4447/uploads/${Product.productImage}`}
                            alt={Product.productName}
                            className="w-full max-w-sm rounded-lg object-cover"
                        />
                    </div>

                    {/* Info */}
                    <div className="space-y-3">
                        <h3 className="text-2xl font-semibold">
                            {Product.productName}
                        </h3>

                        <p className="text-gray-600">
                            {Product.productDescription}
                        </p>

                        <p className="text-xl font-bold text-green-600">
                            ₹ {Product.productPrice}
                        </p>

                        <p>
                            <span className="font-semibold">Stock:</span>{" "}
                            {Product.productStock}
                        </p>

                        <p>
                            <span className="font-semibold">Rating:</span>{" "}
                            ⭐ {Product.productRating}
                        </p>

                        <p className="text-sm text-gray-400">
                            Created At: {Product.createdAt}
                        </p>

                        <button className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                            Add to Cart
                        </button>
                    </div>
                </div>
            )}

            {/* ===== Related Products ===== */}
            <h2 className="text-2xl font-bold mt-12 mb-6">
                Related Products
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {RelatedProduct.map((item) => (
                    <div
                        key={item._id}
                        className="bg-white shadow-md rounded-lg p-4 hover:shadow-xl transition"
                    >
                        <img
                            src={`http://157.66.191.24:4447/uploads/${item.productImage}`}
                            alt={item.productName}
                            className="h-40 w-full object-cover rounded-md"
                        />

                        <div className="mt-3 space-y-1">
                            <h3 className="font-semibold">
                                {item.productName}
                            </h3>

                            <p className="text-sm text-gray-500 line-clamp-2">
                                {item.productDescription}
                            </p>

                            <p className="font-bold text-green-600">
                                ₹ {item.productPrice}
                            </p>

                            <p className="text-sm">
                                ⭐ {item.productRating}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Productdetails
