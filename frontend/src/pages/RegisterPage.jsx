import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, ShoppingCart, Mail, Lock, User } from 'lucide-react';

const RegisterPage = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', confirm: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
        if (errors[e.target.name]) setErrors(prev => ({ ...prev, [e.target.name]: '' }));
    };

    const validate = () => {
        const errs = {};
        if (!formData.name.trim()) errs.name = 'Name is required';
        if (!formData.email.includes('@')) errs.email = 'Enter a valid email';
        if (formData.password.length < 6) errs.password = 'Password must be at least 6 characters';
        if (formData.password !== formData.confirm) errs.confirm = 'Passwords do not match';
        return errs;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length > 0) { setErrors(errs); return; }
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setMessage('🎉 Account created successfully! (Demo mode)');
        }, 1200);
    };

    const fields = [
        { name: 'name', label: 'Full name', type: 'text', placeholder: 'John Doe', Icon: User },
        { name: 'email', label: 'Email address', type: 'email', placeholder: 'you@example.com', Icon: Mail },
        { name: 'password', label: 'Password', type: showPassword ? 'text' : 'password', placeholder: '••••••••', Icon: Lock, hasToggle: true },
        { name: 'confirm', label: 'Confirm password', type: showPassword ? 'text' : 'password', placeholder: '••••••••', Icon: Lock },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50 flex items-center justify-center px-5 py-10">
            <div className="w-full max-w-md">
                <div className="bg-white rounded-3xl shadow-2xl shadow-orange-100 p-8 sm:p-10 border border-slate-100">
                    {/* Logo */}
                    <div className="text-center mb-8">
                        <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-400 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl shadow-orange-200">
                            <ShoppingCart className='text-white' />
                        </div>
                        <h1 className="text-2xl font-bold text-slate-900">Create your account</h1>
                        <p className="text-slate-500 text-sm mt-1">Join thousands of ShopVibe shoppers</p>
                    </div>

                    {message && (
                        <div className="mb-5 px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm text-center font-medium">
                            {message}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {fields.map(({ name, label, type, placeholder, Icon, hasToggle }) => (
                            <div key={name}>
                                <label className="block text-sm font-medium text-slate-700 mb-1.5">{label}</label>
                                <div className="relative">
                                    <input
                                        type={type}
                                        name={name}
                                        value={formData[name]}
                                        onChange={handleChange}
                                        required
                                        placeholder={placeholder}
                                        className={`w-full pl-10 pr-${hasToggle ? '10' : '4'} py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all bg-slate-50 focus:bg-white ${errors[name] ? 'border-red-300' : 'border-slate-200'
                                            }`}
                                    />
                                    <Icon size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                                    {hasToggle && (
                                        <button type="button" onClick={() => setShowPassword(v => !v)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                                            {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                                        </button>
                                    )}
                                </div>
                                {errors[name] && <p className="mt-1 text-xs text-red-500">{errors[name]}</p>}
                            </div>
                        ))}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full mt-2 py-3 bg-gradient-to-r from-orange-500 to-orange-400 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-orange-200 hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed disabled:translate-y-0"
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                    </svg>
                                    Creating account...
                                </span>
                            ) : 'Create Account'}
                        </button>
                    </form>

                    <p className="text-center mt-6 text-sm text-slate-600">
                        Already have an account?{' '}
                        <Link to="/login" className="text-orange-500 font-semibold hover:text-orange-600 transition-colors">
                            Sign in
                        </Link>
                    </p>
                </div>

                <p className="text-center mt-6 text-xs text-slate-400">
                    <Link to="/" className="hover:text-orange-500 transition-colors">← Back to ShopVibe</Link>
                </p>
            </div>
        </div>
    );
};

export default RegisterPage;
