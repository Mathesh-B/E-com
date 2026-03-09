import { Link } from 'react-router-dom';
import { ShoppingBag, Heart, Mail, Phone, MapPin, Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-400 mt-10">
            <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
                {/* Top section */}
                <div className="py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                    {/* Brand */}
                    <div>
                        <Link to="/" className="flex items-center gap-2 mb-4">
                            <div className="w-9 h-9 bg-gradient-to-br from-orange-500 to-orange-400 rounded-xl flex items-center justify-center">
                                <ShoppingBag size={18} className="text-white" />
                            </div>
                            <span className="text-xl font-bold text-white">ShopVibe</span>
                        </Link>
                        <p className="text-sm leading-relaxed mb-5">
                            Your ultimate destination for premium products at unbeatable prices. Shop with confidence.
                        </p>
                        <div className="flex gap-3">
                            {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                                <a key={i} href="#" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-orange-500 transition-colors">
                                    <Icon size={14} className="text-slate-300" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2.5">
                            {[
                                { label: 'Home', path: '/' },
                                { label: 'Products', path: '/products' },
                                { label: 'Categories', path: '/categories' },
                                { label: 'Wishlist', path: '/wishlist' },
                            ].map(link => (
                                <li key={link.path}>
                                    <Link to={link.path} className="text-sm hover:text-orange-400 transition-colors">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Categories</h4>
                        <ul className="space-y-2.5 text-sm">
                            {['Electronics', 'Clothing', 'Footwear', 'Accessories', 'Sports', 'Home & Kitchen'].map(c => (
                                <li key={c}><Link to="/categories" className="hover:text-orange-400 transition-colors">{c}</Link></li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Contact Us</h4>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-center gap-3"><Mail size={14} className="text-orange-400 flex-shrink-0" /> support@shopvibe.com</li>
                            <li className="flex items-center gap-3"><Phone size={14} className="text-orange-400 flex-shrink-0" /> +1 (555) 123-4567</li>
                            <li className="flex items-start gap-3"><MapPin size={14} className="text-orange-400 flex-shrink-0 mt-0.5" /> 123 Commerce St, San Francisco, CA 94102</li>
                        </ul>
                    </div>
                </div>

                {/* Bottom section */}
                <div className="border-t border-slate-800 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
                    <p>© 2026 ShopVibe. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-orange-400 transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-orange-400 transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-orange-400 transition-colors">Cookie Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
