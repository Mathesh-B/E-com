import { Heart, Star, ShoppingCart } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';

const categoryColors = {
    Electronics: 'bg-blue-100 text-blue-700',
    Footwear: 'bg-green-100 text-green-700',
    Accessories: 'bg-amber-100 text-amber-700',
    Sports: 'bg-orange-100 text-orange-700',
    Clothing: 'bg-purple-100 text-purple-700',
    'Home & Kitchen': 'bg-rose-100 text-rose-700',
    'Home & Garden': 'bg-teal-100 text-teal-700',
};

const ProductCard = ({ product }) => {
    const { toggleWishlist, isInWishlist } = useWishlist();
    const inWishlist = isInWishlist(product.id);
    const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    const categoryClass = categoryColors[product.category] || 'bg-slate-100 text-slate-700';

    return (
        <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-slate-100 flex flex-col">
            {/* Image container */}
            <div className="relative overflow-hidden bg-slate-50 aspect-square">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                />
                {/* Discount badge */}
                {discount > 0 && (
                    <div className="absolute top-2 left-2 px-2 py-1 bg-rose-500 text-white text-xs font-bold rounded-lg">
                        -{discount}%
                    </div>
                )}
                {/* Wishlist button */}
                <button
                    onClick={() => toggleWishlist(product)}
                    className={`absolute top-2 right-2 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 shadow-md ${inWishlist
                            ? 'bg-rose-500 text-white scale-110'
                            : 'bg-white/90 text-slate-400 hover:text-rose-500 hover:bg-white'
                        }`}
                >
                    <Heart size={16} fill={inWishlist ? 'currentColor' : 'none'} />
                </button>
                {/* Quick add overlay */}
                <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 p-3">
                    <button className="w-full py-2 flex items-center justify-center gap-2 bg-gray-900/90 backdrop-blur-sm text-white text-xs font-semibold rounded-xl hover:bg-gray-900 transition-colors">
                        <ShoppingCart size={14} />
                        Add to Cart
                    </button>
                </div>
            </div>

            {/* Details */}
            <div className="p-4 flex flex-col flex-1">
                <span className={`inline-block mb-2 px-2 py-0.5 text-xs font-semibold rounded-full w-fit ${categoryClass}`}>
                    {product.category}
                </span>
                <h3 className="text-sm font-semibold text-slate-800 mb-2 line-clamp-2 leading-snug flex-1">
                    {product.name}
                </h3>
                {/* Rating */}
                <div className="flex items-center gap-1 mb-3">
                    <div className="flex">
                        {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                size={12}
                                className={i < Math.floor(product.rating) ? 'text-amber-400' : 'text-slate-200'}
                                fill={i < Math.floor(product.rating) ? 'currentColor' : 'currentColor'}
                            />
                        ))}
                    </div>
                    <span className="text-xs text-slate-500">({product.reviews?.toLocaleString()})</span>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-2">
                    <span className="text-lg font-bold text-slate-900">${product.price.toFixed(2)}</span>
                    {product.originalPrice > product.price && (
                        <span className="text-sm text-slate-400 line-through">${product.originalPrice.toFixed(2)}</span>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
