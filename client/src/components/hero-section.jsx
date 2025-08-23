import { Button } from "@/components/ui/button";
import { CreditCard, ArrowRight, Star } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-gray-50 to-white py-16 lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
          <div className="mb-12 lg:mb-0">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
              The Best Choice for
              <span className="text-teal-primary"> Forex Card</span>
              <br />Solutions
            </h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Experience seamless international transactions with our premium forex cards. 
              Get competitive exchange rates, zero markup fees, and 24/7 global acceptance 
              for all your travel and business needs.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button 
                className="bg-teal-primary hover:bg-teal-secondary text-white px-8 py-3 rounded-full font-medium transition-colors flex items-center justify-center"
                data-testid="button-apply-forex-card"
              >
                <CreditCard className="mr-2 w-4 h-4" />
                Apply for Forex Card
              </Button>
              <Button 
                variant="ghost" 
                className="text-teal-primary hover:text-teal-secondary font-medium flex items-center justify-center"
                data-testid="button-learn-more"
              >
                Learn More <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full border-2 border-white bg-gradient-to-r from-blue-400 to-purple-500"></div>
                <div className="w-8 h-8 rounded-full border-2 border-white bg-gradient-to-r from-green-400 to-blue-500"></div>
                <div className="w-8 h-8 rounded-full border-2 border-white bg-gradient-to-r from-purple-400 to-pink-500"></div>
              </div>
              <div>
                <div className="flex text-yellow-400 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-gray-600">
                  Over <span className="font-semibold" data-testid="text-active-users">25k+</span> Active Users
                </p>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="relative z-10">
              {/* Modern forex card with gradient background showing international design */}
              <div className="relative transform rotate-6 hover:rotate-3 transition-transform duration-500">
                <div className="w-80 h-48 bg-gradient-to-br from-purple-400 via-pink-400 to-blue-400 rounded-2xl shadow-2xl relative overflow-hidden">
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
              
              {/* Second card positioned behind and slightly to the left */}
              <div className="absolute -top-8 -left-8 transform -rotate-12">
                <div className="w-80 h-48 bg-gradient-to-br from-teal-400 via-green-400 to-blue-400 rounded-2xl shadow-xl relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-black/10 to-transparent"></div>
                  <div className="p-6 h-full flex flex-col justify-between text-white">
                    <div className="flex justify-between items-start">
                      <div className="w-12 h-8 bg-gradient-to-r from-yellow-400 to-orange-400 rounded"></div>
                      <div className="text-2xl font-bold opacity-80">MC</div>
                    </div>
                    <div>
                      <p className="text-lg font-mono tracking-wider mb-2">8765 4321 0987 6543</p>
                      <div className="flex justify-between text-sm">
                        <span>JANE SMITH</span>
                        <span>08/27</span>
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
