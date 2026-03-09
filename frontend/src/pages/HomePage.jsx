import { useState, useEffect } from 'react';
import axios from 'axios';
import Carousel from '../components/Carousel';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';
import { ArrowRight, TrendingUp, Shield, Truck, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
    { icon: Truck, title: 'Free Shipping', desc: 'On orders over $50' },
    { icon: Shield, title: 'Secure Payment', desc: '100% protected transactions' },
    { icon: RotateCcw, title: 'Easy Returns', desc: '30-day return policy' },
    { icon: TrendingUp, title: 'Best Prices', desc: 'Guaranteed lowest prices' },
];

const HomePage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await axios.get('/api/products');
                setProducts(res.data.data);
            } catch (err) {
                setError('Failed to load products. Please ensure the backend is running.');
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Spacer for fixed navbar */}
            <div className="h-16" />

            {/* Hero Carousel */}
            <div className="py-2 px-2">
                <Carousel />
            </div>

            {/* Feature Highlights */}
            <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12 py-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {features.map(({ icon: Icon, title, desc }) => (
                        <div key={title} className="flex items-center gap-3 p-4 bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-10 h-10 flex-shrink-0 bg-gradient-to-br from-orange-100 to-orange-50 rounded-xl flex items-center justify-center">
                                <Icon size={18} className="text-orange-500" />
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-slate-800">{title}</p>
                                <p className="text-xs text-slate-500">{desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Featured Products */}
            <div className="max-w-7xl mx-auto px-8 sm:px-10 lg:px-12 pb-8">
                {/* Section header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <div className="w-1 h-6 bg-gradient-to-b from-orange-500 to-orange-400 rounded-full" />
                            <span className="text-sm font-semibold text-orange-500 uppercase tracking-wider">Handpicked For You</span>
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Featured Products</h2>
                    </div>
                    <Link
                        to="/products"
                        className="hidden sm:flex items-center gap-2 text-sm font-semibold text-orange-500 hover:text-orange-600 transition-colors group"
                    >
                        View All
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                {loading && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">

                        {[...Array(12)].map((_, i) => (
                            <div key={i} className="bg-white rounded-2xl overflow-hidden animate-pulse border border-slate-100">
                                <div className="aspect-square bg-slate-200" />
                                <div className="p-4 space-y-2">
                                    <div className="h-3 bg-slate-200 rounded w-1/3" />
                                    <div className="h-4 bg-slate-200 rounded w-3/4" />
                                    <div className="h-3 bg-slate-200 rounded w-1/2" />
                                    <div className="h-5 bg-slate-200 rounded w-1/4" />
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {error && (
                    <div className="text-center py-20">
                        <div className="text-5xl mb-4">⚠️</div>
                        <h3 className="text-lg font-semibold text-slate-700 mb-2">Failed to Load Products</h3>
                        <p className="text-slate-500 text-sm">{error}</p>
                    </div>
                )}

                {!loading && !error && (
                    <>
                        {/* 3 rows × 4 cols = 12 products */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
                            {products.slice(0, 12).map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                        <div className="text-center mt-10">
                            <Link
                                to="/products"
                                className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-orange-500 to-orange-400 text-white font-semibold rounded-full shadow-md hover:shadow-xl hover:shadow-orange-200 hover:-translate-y-0.5 transition-all duration-200"
                            >
                                View All Products
                                <ArrowRight size={16} />
                            </Link>
                        </div>
                    </>
                )}
            </div>

            <Footer />
        </div>
    );
};

export default HomePage;
