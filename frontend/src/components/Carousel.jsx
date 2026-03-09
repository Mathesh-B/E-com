import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const slides = [
    {
        id: 1,
        title: 'Discover Amazing Deals',
        subtitle: 'Shop the latest trends with up to 40% off on premium products',
        gradient: 'from-orange-500 via-orange-400 to-orange-600',
        accent: 'from-orange-300 to-orange-400',
        cta: 'Shop Now',
        link: '/products',
        badge: '🔥 Hot Deals',

    },
    {
        id: 2,
        title: 'New Collection Arrived',
        subtitle: 'Explore our curated selection of fashion & accessories for every style',
        gradient: 'from-cyan-600 via-teal-600 to-emerald-600',
        accent: 'from-cyan-300 to-emerald-300',
        cta: 'Explore Collection',
        link: '/categories',
        badge: '✨ New Arrivals',

    },
    {
        id: 3,
        title: 'Tech That Elevates Life',
        subtitle: 'From smart gadgets to premium electronics — find your next upgrade',
        gradient: 'from-rose-500 via-pink-600 to-orange-500',
        accent: 'from-yellow-300 to-rose-300',
        cta: 'View Electronics',
        link: '/products',
        badge: '💡 Featured Tech',

    },
    {
        id: 4,
        title: 'Sport & Outdoor Gear',
        subtitle: 'Level up your active lifestyle with performance equipment & apparel',
        gradient: 'from-blue-700 via-blue-400 to-pink-400',
        accent: 'from-blue-300 to-pink-300',
        cta: 'Get Active',
        link: '/products',
        badge: '🏃 Active Life',

    },
];

const Carousel = () => {
    const [current, setCurrent] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);

    const goTo = useCallback((index) => {
        if (isAnimating) return;
        setIsAnimating(true);
        setCurrent((index + slides.length) % slides.length);
        setTimeout(() => setIsAnimating(false), 600);
    }, [isAnimating]);

    const next = () => goTo(current + 1);
    const prev = () => goTo(current - 1);

    useEffect(() => {
        const timer = setInterval(next, 4500);
        return () => clearInterval(timer);
    }, [current]);

    const slide = slides[current];

    return (
        <div className="relative h-[480px] sm:h-[520px] overflow-hidden rounded-2xl mx-4 sm:mx-6 lg:mx-8 shadow-2xl">
            {/* Background */}
            <div className={`absolute inset-0 bg-gradient-to-br ${slide.gradient} transition-all duration-700`} />

            {/* Decorative circles */}
            <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/10 blur-sm" />
            <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-white/10 blur-sm" />
            <div className="absolute top-10 right-40 w-32 h-32 rounded-full bg-white/5" />

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col justify-center px-8 sm:px-16 lg:px-24 max-w-3xl">
                <span className={`inline-block mb-4 px-4 py-1.5 bg-gradient-to-r ${slide.accent} text-white text-sm font-semibold rounded-full shadow-md w-fit`}>
                    {slide.badge}
                </span>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4 leading-tight drop-shadow-lg">
                    {slide.title}
                </h1>
                <p className="text-white/85 text-base sm:text-lg mb-8 max-w-lg leading-relaxed">
                    {slide.subtitle}
                </p>
                <div className="flex gap-4">
                    <Link
                        to={slide.link}
                        className="px-6 py-3 bg-white text-gray-900 font-bold rounded-full shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-200 text-sm sm:text-base"
                    >
                        {slide.cta}
                    </Link>
                    <Link
                        to="/products"
                        className="px-6 py-3 bg-white/20 border border-white/40 text-white font-semibold rounded-full hover:bg-white/30 transition-all duration-200 text-sm sm:text-base backdrop-blur-sm"
                    >
                        Browse All
                    </Link>
                </div>
            </div>

            {/* Floating emoji pattern */}
            <div className="absolute right-8 sm:right-16 top-1/2 -translate-y-1/2 text-6xl sm:text-7xl lg:text-8xl opacity-30 select-none pointer-events-none filter blur-sm">
                {slide.pattern}
            </div>
            <div className="absolute right-12 sm:right-20 top-1/2 -translate-y-1/2 text-5xl sm:text-6xl lg:text-7xl opacity-60 select-none pointer-events-none">
                {slide.pattern}
            </div>

            {/* Prev / Next */}
            <button
                onClick={prev}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-white/20 border border-white/30 text-white hover:bg-white/40 transition-all backdrop-blur-sm"
            >
                <ChevronLeft size={20} />
            </button>
            <button
                onClick={next}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-white/20 border border-white/30 text-white hover:bg-white/40 transition-all backdrop-blur-sm"
            >
                <ChevronRight size={20} />
            </button>

            {/* Dots */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
                {slides.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => goTo(i)}
                        className={`transition-all duration-300 rounded-full ${i === current ? 'w-8 h-2.5 bg-white' : 'w-2.5 h-2.5 bg-white/40'
                            }`}
                    />
                ))}
            </div>

            {/* Slide counter */}
            <div className="absolute top-5 right-5 px-3 py-1 bg-black/30 backdrop-blur-sm text-white text-xs font-semibold rounded-full">
                {current + 1} / {slides.length}
            </div>
        </div>
    );
};

export default Carousel;
