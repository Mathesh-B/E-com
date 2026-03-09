import { useState, useEffect } from 'react';
import axios from 'axios';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const categoryMeta = {
    Electronics: { gradient: 'from-blue-500 to-cyan-500' },
    Footwear: { gradient: 'from-green-500 to-teal-500' },
    Accessories: { gradient: 'from-amber-500 to-orange-500' },
    Sports: { gradient: 'from-orange-500 to-red-500' },
    Clothing: { gradient: 'from-purple-500 to-violet-500' },
    'Home & Kitchen': { gradient: 'from-rose-500 to-pink-500' },
    'Home & Garden': { gradient: 'from-teal-500 to-emerald-500' },
};

const CategoriesPage = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await axios.get('/api/categories');
                setCategories(res.data.data);
            } catch {
                // fallback
            } finally {
                setLoading(false);
            }
        };
        fetchCategories();
    }, []);

    return (
        <div className="min-h-screen bg-slate-50">
            <div className="h-16" />

            {/* Hero */}
            <div className="bg-gradient-to-r from-orange-500 to-orange-400 py-12 px-4">
                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-3xl sm:text-4xl font-black text-white mb-2">Shop by Category</h1>
                    <p className="text-orange-200 text-sm sm:text-base">Find exactly what you're looking for</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-14">
                {loading ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="h-40 bg-slate-200 rounded-2xl animate-pulse" />
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                        {categories.map(cat => {
                            const meta = categoryMeta[cat.name] || { emoji: '🛍️', gradient: 'from-slate-500 to-slate-700' };
                            return (
                                <Link
                                    key={cat.name}
                                    to={`/products?category=${encodeURIComponent(cat.name)}`}
                                    className="group relative overflow-hidden rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                                >
                                    <div className={`h-44 bg-gradient-to-br ${meta.gradient} p-6 flex flex-col justify-between`}>

                                        <div>
                                            <h3 className="text-white font-bold text-lg leading-tight">{cat.name}</h3>
                                            <p className="text-white/75 text-xs mt-1">{cat.count} {cat.count === 1 ? 'product' : 'products'}</p>
                                        </div>
                                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                                        <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-0 translate-x-2">
                                            <ArrowRight size={14} className="text-white" />
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                )}

                {/* All Products CTA */}
                <div className="mt-14 text-center">
                    <p className="text-slate-500 mb-4">Looking for something specific?</p>
                    <Link
                        to="/products"
                        className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-orange-500 to-orange-400 text-white font-semibold rounded-full shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all"
                    >
                        View All Products <ArrowRight size={16} />
                    </Link>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default CategoriesPage;
