import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';
import { useWishlist } from '../context/WishlistContext';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';

const WishlistPage = () => {
    const { wishlist } = useWishlist();

    return (
        <div className="min-h-screen bg-slate-50">
            <div className="h-16" />

            {/* Hero */}
            <div className="bg-gradient-to-r from-orange-500 to-orange-400 py-12 px-4">

                {/* <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-3xl sm:text-4xl font-black text-white mb-2">All Products</h1>
                    <p className="text-orange-200 text-sm sm:text-base">Explore our complete collection of premium products</p>
                </div> */}

                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-3xl text-base sm:text-4xl font-bold text-white mb-2 flex items-center justify-center gap-3">
                        <Heart size={32} fill="white" /> My Wishlist
                    </h1>
                    <p className="text-rose-100 text-sm">{wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12">
                {wishlist.length === 0 ? (
                    <div className="text-center py-24">
                        <div className="w-20 h-20 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Heart size={36} className="text-rose-400" />
                        </div>
                        <h2 className="text-xl font-bold text-slate-700 mb-2">Your wishlist is empty</h2>
                        <p className="text-slate-400 text-sm mb-8">Save items you love by clicking the heart icon on any product.</p>
                        <Link
                            to="/products"
                            className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-orange-500 to-orange-400 text-white font-semibold rounded-full hover:shadow-lg hover:shadow-orange-200 hover:-translate-y-0.5 transition-all"
                        >
                            <ShoppingBag size={16} /> Browse Products
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
                        {wishlist.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}
            </div>

            <Footer />
        </div>
    );
};

export default WishlistPage;
