import { ShoppingCart, CheckCircle, AlertCircle } from "lucide-react";
import Image from "next/image";

interface ProductProps {
    id: string;
    title: string;
    price: number;
    imageUrl: string;
    inStock: boolean;
    partNumber: string;
}

export function ProductCard({ title, price, imageUrl, inStock, partNumber }: ProductProps) {
    return (
        <div className="w-full max-w-sm bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden my-2 hover:shadow-md transition-shadow">
            <div className="flex p-4 gap-4">
                {/* Image rendering removed as per user request */}

                <div className="flex-1 flex flex-col justify-between">
                    <div>
                        <h3 className="text-sm font-semibold text-brand-blue line-clamp-2 leading-snug mb-1">
                            {title}
                        </h3>
                        <p className="text-xs text-gray-500 mb-2">Part #: {partNumber}</p>
                    </div>

                    <div className="flex items-center justify-between mt-auto">
                        <span className="font-bold text-lg text-gray-900">${price.toFixed(2)}</span>
                        {inStock ? (
                            <div className="flex items-center text-xs text-green-600 font-medium">
                                <CheckCircle className="w-3 h-3 mr-1" /> In Stock
                            </div>
                        ) : (
                            <div className="flex items-center text-xs text-red-500 font-medium">
                                <AlertCircle className="w-3 h-3 mr-1" /> Out of Stock
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Actions */}
            <div className="bg-gray-50 px-4 py-3 border-t border-gray-100 flex gap-2">
                <button className="flex-1 bg-brand-orange text-white text-sm font-semibold py-2 rounded-md hover:bg-opacity-90 transition flex items-center justify-center gap-2">
                    <ShoppingCart className="w-4 h-4" /> Add to Cart
                </button>
                <button className="px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-100 transition">
                    Details
                </button>
            </div>
        </div>
    );
}
