import { useState } from "react";
import { Link } from "wouter";
import { CreditCard, Menu, X } from "lucide-react";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-teal-primary to-teal-secondary rounded-full flex items-center justify-center">
                <CreditCard className="text-white w-4 h-4" />
              </div>
              <span className="text-xl font-bold text-gray-900">forex accounting</span>
            </div>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link 
                href="/" 
                className="text-gray-900 hover:text-teal-primary px-3 py-2 text-sm font-medium transition-colors"
                data-testid="nav-home"
              >
                Home
              </Link>
              <Link 
                href="#about" 
                className="text-gray-500 hover:text-teal-primary px-3 py-2 text-sm font-medium transition-colors"
                data-testid="nav-about"
              >
                About Us
              </Link>
              <Link 
                href="#services" 
                className="text-gray-500 hover:text-teal-primary px-3 py-2 text-sm font-medium transition-colors"
                data-testid="nav-services"
              >
                Services
              </Link>
              <Link 
                href="#features" 
                className="text-gray-500 hover:text-teal-primary px-3 py-2 text-sm font-medium transition-colors"
                data-testid="nav-features"
              >
                Features
              </Link>
              <Link 
                href="#contact" 
                className="text-gray-500 hover:text-teal-primary px-3 py-2 text-sm font-medium transition-colors"
                data-testid="nav-contact"
              >
                Contact Us
              </Link>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-4">
            <Link 
              href="/login"
              className="text-teal-primary hover:text-teal-secondary px-4 py-2 text-sm font-medium transition-colors"
              data-testid="button-login"
            >
              Login
            </Link>
            <Link 
              href="/register"
              className="bg-teal-primary hover:bg-teal-secondary text-white px-6 py-2 rounded-full text-sm font-medium transition-colors"
              data-testid="button-register"
            >
              Register
            </Link>
          </div>
          
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              data-testid="button-menu-toggle"
              className="p-2"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <Link href="/" className="text-gray-900 hover:text-teal-primary block px-3 py-2 text-base font-medium">
                Home
              </Link>
              <Link href="#about" className="text-gray-500 hover:text-teal-primary block px-3 py-2 text-base font-medium">
                About Us
              </Link>
              <Link href="#services" className="text-gray-500 hover:text-teal-primary block px-3 py-2 text-base font-medium">
                Services
              </Link>
              <Link href="#features" className="text-gray-500 hover:text-teal-primary block px-3 py-2 text-base font-medium">
                Features
              </Link>
              <Link href="#contact" className="text-gray-500 hover:text-teal-primary block px-3 py-2 text-base font-medium">
                Contact Us
              </Link>
              <div className="pt-4 pb-3 border-t border-gray-200">
                <Link href="/login" className="block px-3 py-2 text-base font-medium text-teal-primary">
                  Login
                </Link>
                <Link href="/register" className="block px-3 py-2 text-base font-medium bg-teal-primary text-white rounded-lg mt-2">
                  Register
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}