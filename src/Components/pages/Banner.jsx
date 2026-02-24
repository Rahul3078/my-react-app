import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useNavigate } from "react-router-dom";

// Add this CSS to your global styles or in a <style> tag
const sliderStyles = `
  .hero-slider .slick-dots {
    bottom: 25px !important;
  }
  .hero-slider .slick-dots li button:before {
    color: white !important;
    opacity: 0.5 !important;
    font-size: 10px !important;
  }
  .hero-slider .slick-dots li.slick-active button:before {
    opacity: 1 !important;
  }
  .hero-slider .slick-prev,
  .hero-slider .slick-next {
    z-index: 10;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.2);
    display: flex !important;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
  }
  .hero-slider .slick-prev:hover,
  .hero-slider .slick-next:hover {
    background: rgba(255, 255, 255, 0.3);
  }
  .hero-slider .slick-prev {
    left: 25px;
  }
  .hero-slider .slick-next {
    right: 25px;
  }
  .hero-slider .slick-prev:before,
  .hero-slider .slick-next:before {
    font-size: 20px;
    color: white;
  }
`;

// Banner data - you can fetch this from API or use static data
const banners = [
    {
        id: 1,
        title: "Summer Sale 2024",
        subtitle: "Up to 50% off on selected items",
        description: "Don't miss out on the biggest sale of the season",
        buttonText: "Shop Now",
        buttonLink: "/products",
        image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
        bgGradient: "from-indigo-600 via-purple-600 to-pink-600",
        textColor: "text-white"
    },
    {
        id: 2,
        title: "New Arrivals",
        subtitle: "Fresh styles just landed",
        description: "Discover the latest trends in fashion and lifestyle",
        buttonText: "Explore",
        buttonLink: "/new-arrivals",
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
        bgGradient: "from-blue-600 via-cyan-500 to-teal-400",
        textColor: "text-white"
    },
    {
        id: 3,
        title: "Free Shipping",
        subtitle: "On all orders over $50",
        description: "Limited time offer with no minimum purchase",
        buttonText: "Learn More",
        buttonLink: "/shipping",
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
        bgGradient: "from-green-600 via-emerald-500 to-teal-400",
        textColor: "text-white"
    },
    {
        id: 4,
        title: "Premium Collection",
        subtitle: "Luxury at its finest",
        description: "Experience premium quality with our exclusive collection",
        buttonText: "View Collection",
        buttonLink: "/premium",
        image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
        bgGradient: "from-gray-800 via-gray-700 to-gray-600",
        textColor: "text-white"
    }
];

const Banner = () => {
    const navigate = useNavigate();

    const sliderSettings = {
        dots: true,
        infinite: true,
        speed: 1000,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        pauseOnHover: true,
        fade: true,
        arrows: true,
        dotsClass: "slick-dots slick-thumb",
        customPaging: () => (
            <div className="w-2 h-2 bg-white rounded-full opacity-50 hover:opacity-100 transition-opacity"></div>
        ),
        responsive: [
            {
                breakpoint: 768,
                settings: {
                    arrows: false,
                    dots: true
                }
            }
        ]
    };

    const handleShopNow = (link) => {
        navigate(link);
    };

    return (
        <>
            <style>{sliderStyles}</style>
            <section className="relative overflow-hidden">
                <Slider {...sliderSettings} className="hero-slider">
                    {banners.map((banner) => (
                        <div key={banner.id} className="relative">
                            {/* Background Image with Gradient Overlay */}
                            <div className={`relative h-[300px] md:h-[400px] lg:h-[550px] overflow-hidden`}>
                                <div className="absolute inset-0">
                                    <img
                                        src={banner.image}
                                        alt={banner.title}
                                        className="w-full h-full object-cover"
                                        loading="lazy"
                                    />
                                    <div className={`absolute inset-0 bg-gradient-to-r ${banner.bgGradient} opacity-80`}></div>
                                </div>

                                {/* Content */}
                                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
                                    <div className="text-left max-w-2xl">
                                        {/* Badge */}
                                        <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm mb-6">
                                            <span className="text-sm font-semibold">Special Offer</span>
                                        </div>

                                        {/* Title */}
                                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 tracking-tight">
                                            {banner.title}
                                        </h1>

                                        {/* Subtitle */}
                                        <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold mb-4 opacity-90">
                                            {banner.subtitle}
                                        </h2>

                                        {/* Description */}
                                        <p className="text-lg md:text-xl mb-8 opacity-90 max-w-xl">
                                            {banner.description}
                                        </p>

                                        {/* CTA Buttons */}
                                        <div className="flex flex-col sm:flex-row gap-4">
                                            <button
                                                onClick={() => handleShopNow(banner.buttonLink)}
                                                className="bg-white text-gray-900 px-8 py-3 rounded-lg font-bold text-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-2xl"
                                            >
                                                {banner.buttonText}
                                            </button>
                                            <button
                                                onClick={() => navigate('/products')}
                                                className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-white/10 transform hover:scale-105 transition-all duration-300"
                                            >
                                                Browse All
                                            </button>
                                        </div>

                                        {/* Stats */}
                                        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-6 max-w-md">
                                            <div className="text-center">
                                                <div className="text-3xl font-bold">500+</div>
                                                <div className="text-sm opacity-80">Products</div>
                                            </div>
                                            <div className="text-center">
                                                <div className="text-3xl font-bold">24/7</div>
                                                <div className="text-sm opacity-80">Support</div>
                                            </div>
                                            <div className="text-center hidden md:block">
                                                <div className="text-3xl font-bold">Free</div>
                                                <div className="text-sm opacity-80">Shipping</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Decorative Elements */}
                                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/20 to-transparent"></div>

                                {/* Scroll Indicator */}
                                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden md:block">
                                    <div className="animate-bounce">
                                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </Slider>

                {/* Floating Elements for Modern Look */}
                <div className="absolute top-10 right-10 hidden lg:block">
                    <div className="w-64 h-64 rounded-full bg-white/5 blur-3xl"></div>
                </div>
                <div className="absolute bottom-10 left-10 hidden lg:block">
                    <div className="w-96 h-96 rounded-full bg-purple-500/5 blur-3xl"></div>
                </div>
            </section>
        </>
    );
};

export default Banner;