import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';
import { Search, X } from 'lucide-react';

const categories = ['All', 'Electronics', 'Footwear', 'Accessories', 'Sports', 'Clothing', 'Home & Kitchen', 'Home & Garden'];

const ProductsPage = () => {
    const [products, setProducts] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [search, setSearch] = useState('');
    const [activeCategory, setActiveCategory] = useState('All');

    const location = useLocation();

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const q = params.get('search');
        setSearch(q || '');
    }, [location.search]);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await axios.get('/api/products');
                setProducts(res.data.data);
            } catch (err) {
                setError('Failed to load products.');
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    useEffect(() => {
        let result = [...products];
        if (activeCategory !== 'All') result = result.filter(p => p.category === activeCategory);
        if (search) result = result.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
        setFiltered(result);
    }, [products, activeCategory, search]);

    return (
        <div className="min-h-screen bg-slate-50">
            <div className="h-16" />

            {/* Hero banner */}
            <div className="bg-gradient-to-r from-orange-500 to-orange-400 py-12 px-4">
                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-3xl sm:text-4xl font-black text-white mb-2">All Products</h1>
                    <p className="text-orange-200 text-sm sm:text-base">Explore our complete collection of premium products</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-10">
                {/* Filters bar */}
                <div className="flex flex-col sm:flex-row items-center justify-end mb-8">
                    {/* Results count */}
                    <span className="text-sm text-slate-500 ml-auto">
                        {filtered.length} {filtered.length === 1 ? 'product' : 'products'}
                    </span>
                </div>

                {/* Category pills */}
                <div className="flex gap-2 flex-wrap mb-8">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-4 py-1.5 text-sm font-medium rounded-full border transition-all ${activeCategory === cat
                                ? 'bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-200'
                                : 'bg-white text-slate-600 border-slate-200 hover:border-orange-300 hover:text-orange-500'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {loading && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
                        {[...Array(12)].map((_, i) => (
                            <div key={i} className="bg-white rounded-2xl animate-pulse border border-slate-100 overflow-hidden">
                                <div className="aspect-square bg-slate-200" />
                                <div className="p-4 space-y-2">
                                    <div className="h-3 bg-slate-200 rounded w-1/3" />
                                    <div className="h-4 bg-slate-200 rounded w-3/4" />
                                    <div className="h-5 bg-slate-200 rounded w-1/4" />
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {error && (
                    <div className="text-center py-20">
                        <p className="text-5xl mb-4">⚠️</p>
                        <p className="text-slate-500">{error}</p>
                    </div>
                )}

                {!loading && !error && filtered.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-5xl mb-4">🔍</p>
                        <h3 className="text-lg font-semibold text-slate-700">No products found</h3>
                        <p className="text-slate-400 text-sm mt-1">Try adjusting your search or filters</p>
                    </div>
                )}

                {!loading && !error && filtered.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
                        {filtered.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}
            </div>

            <Footer />
        </div>
    );
};

export default ProductsPage;
