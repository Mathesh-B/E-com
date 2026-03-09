import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Heart, Search, ShoppingCart, Menu, X, ChevronDown } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [isScrolled, setIsScrolled] = useState(false);
    const { wishlist } = useWishlist();
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const searchParam = params.get('search') || '';
        if (location.pathname === '/products') {
            setSearchQuery(searchParam);
        } else {
            setSearchQuery('');
        }
    }, [location.pathname, location.search]);

    const handleSearchChange = (e) => {
        const value = e.target.value;
        setSearchQuery(value);
        if (location.pathname === '/products') {
            if (value.trim()) {
                navigate(`/products?search=${encodeURIComponent(value)}`, { replace: true });
            } else {
                navigate(`/products`, { replace: true });
            }
        }
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
        } else {
            navigate(`/products`);
        }
    };

    const clearSearch = () => {
        setSearchQuery('');
        if (location.pathname === '/products') {
            navigate(`/products`, { replace: true });
        }
    };

    const navLinks = [
        { label: 'Home', path: '/' },
        { label: 'Products', path: '/products' },
        { label: 'Categories', path: '/categories' },
    ];

    return (
        <nav className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-slate/95 backdrop-blur-md shadow-sm border-b border-slate-100' : 'bg-slate-900 '
            }`}>
            <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 flex-shrink-0">
                        <div className="w-9 h-9 bg-gradient-to-br from-orange-500 to-orange-400 rounded-xl flex items-center justify-center shadow-md">
                            <ShoppingCart className='text-white' />
                        </div>
                        <span className="text-xl font-800 bg-gradient-to-r from-orange-500 to-orange-400 bg-clip-text text-transparent font-bold">
                            E-Shop
                        </span>
                    </Link>

                    {/* Search bar - desktop */}
                    <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-md mx-8">
                        <div className="relative w-full">
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={handleSearchChange}
                                placeholder="Search products..."
                                className="w-full pl-9 pr-9 py-2 rounded-full border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all"
                            />
                            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            {searchQuery && (
                                <button type="button" onClick={clearSearch} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors">
                                    <X size={15} />
                                </button>
                            )}
                        </div>
                    </form>

                    {/* Desktop nav */}
                    <div className="hidden md:flex items-center gap-6">
                        {navLinks.map(link => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className="text-sm font-medium text-gray-300 hover:text-orange-500  transition-colors relative group"
                            >
                                {link.label}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-500  rounded-full transition-all group-hover:w-full" />
                            </Link>
                        ))}

                        {/* Wishlist */}
                        <Link to="/wishlist" className="relative p-2 text-slate-600 hover:text-orange-500 transition-colors">
                            <Heart size={20} />
                            {wishlist.length > 0 && (
                                <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                                    {wishlist.length}
                                </span>
                            )}
                        </Link>

                        {/* Auth buttons */}
                        <Link
                            to="/login"
                            className="px-4 py-2 text-sm font-medium text-gray-300 border border-orange-400 rounded-full hover:bg-orange-50 text-orange-400 transition-all"
                        >
                            Login
                        </Link>
                        <Link
                            to="/register"
                            className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-orange-500 to-orange-400 rounded-full hover:shadow-md hover:shadow-orange-200 transition-all hover:-translate-y-0.5"
                        >
                            Register
                        </Link>
                    </div>

                    {/* Mobile right actions */}
                    <div className="md:hidden flex items-center gap-3">
                        <Link to="/wishlist" className="relative p-1.5 text-slate-600">
                            <Heart size={20} />
                            {wishlist.length > 0 && (
                                <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                                    {wishlist.length}
                                </span>
                            )}
                        </Link>
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="p-1.5 text-slate-600 hover:text-orange-500 transition-colors"
                        >
                            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
                        </button>
                    </div>
                </div>

            </div >

            {/* Mobile menu */}
            {
                isMenuOpen && (
                    <div className="md:hidden border-t border-slate-100 bg-white px-4 py-4 space-y-3 shadow-lg">
                        {navLinks.map(link => (
                            <Link
                                key={link.path}
                                to={link.path}
                                onClick={() => setIsMenuOpen(false)}
                                className="block py-2 text-sm font-medium text-slate-700 hover:text-orange-500 transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                        <div className="pt-3 border-t border-slate-100 flex gap-3">
                            <Link to="/login" onClick={() => setIsMenuOpen(false)} className="flex-1 py-2 text-center text-sm font-medium text-orange-400 border border-orange-400 rounded-full hover:bg-orange-50 transition-all">
                                Login
                            </Link>
                            <Link to="/register" onClick={() => setIsMenuOpen(false)} className="flex-1 py-2 text-center text-sm font-medium text-white bg-gradient-to-r from-orange-500 to-orange-400 rounded-full">
                                Register
                            </Link>
                        </div>
                    </div>
                )
            }
        </nav >
    );
};

export default Navbar;
