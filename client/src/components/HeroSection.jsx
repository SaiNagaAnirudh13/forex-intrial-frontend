import { useState, useEffect } from "react";
import { Link } from "wouter";
import { CreditCard, ArrowRight } from "lucide-react";

const slides = [
  {
    title: "Premium Forex Cards",
    subtitle: "International Payments Made Easy",
    description: "Get the best exchange rates with zero markup fees for all your international transactions.",
    bgGradient: "from-purple-400 via-pink-400 to-blue-400"
  },
  {
    title: "Global Acceptance",
    subtitle: "Use Anywhere, Anytime",
    description: "Accepted at millions of locations worldwide. Shop, dine, and travel with confidence.",
    bgGradient: "from-teal-400 via-green-400 to-blue-400"
  },
  {
    title: "Secure Transactions",
    subtitle: "Bank-Level Security",
    description: "Advanced encryption and fraud protection to keep your money safe wherever you go.",
    bgGradient: "from-blue-400 via-indigo-400 to-purple-400"
  }
];

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[currentSlide];

  return (
    <section className="bg-gradient-to-br from-gray-50 to-white py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
          {/* Left side - Carousel */}
          <div className="mb-12 lg:mb-0">
            <div className="transition-all duration-500">
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
                {slide.title}
                <br />
                <span className="text-teal-primary">{slide.subtitle}</span>
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                {slide.description}
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link 
                href="/register"
                className="bg-teal-primary hover:bg-teal-secondary text-white px-8 py-3 rounded-full font-medium transition-colors flex items-center justify-center"
                data-testid="button-apply-forex-card"
              >
                <CreditCard className="mr-2 w-4 h-4" />
                Apply for Forex Card
              </Link>
              <Link 
                href="#about"
                className="text-teal-primary hover:text-teal-secondary font-medium flex items-center justify-center"
                data-testid="button-learn-more"
              >
                Learn More <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
            
            {/* Slide indicators */}
            <div className="flex space-x-2 mb-8">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentSlide ? 'bg-teal-primary' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
          
          {/* Right side - Image */}
          <div className="relative">
            <div className="relative z-10">
              <div className="relative transform rotate-6 hover:rotate-3 transition-transform duration-500">
                <div className={`w-80 h-48 bg-gradient-to-br ${slide.bgGradient} rounded-2xl shadow-2xl relative overflow-hidden transition-all duration-500`}>
                  <div className="absolute inset-0 bg-gradient-to-br from-black/10 to-transparent"></div>
                  <div className="p-6 h-full flex flex-col justify-between text-white">
                    <div className="flex justify-between items-start">
                      <div className="w-12 h-8 bg-gradient-to-r from-yellow-400 to-orange-400 rounded"></div>
                      <div className="text-2xl font-bold opacity-80">VISA</div>
                    </div>
                    <div>
                      <p className="text-lg font-mono tracking-wider mb-2">1234 5678 9123 4567</p>
                      <div className="flex justify-between text-sm">
                        <span>JOHN DOE</span>
                        <span>12/28</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}