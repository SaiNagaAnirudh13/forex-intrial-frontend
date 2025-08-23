import { Button } from "@/components/ui/button";
import { ArrowRight, CreditCard, Users } from "lucide-react";

export default function CardCustomizationSection() {
  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <div className="mb-12 lg:mb-0 relative">
            {/* Professional forex card display showing international currencies */}
            <div className="relative">
              <div className="w-80 h-56 bg-gradient-to-br from-teal-400 to-green-400 rounded-2xl shadow-2xl relative overflow-hidden mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-black/10 to-transparent"></div>
                <div className="p-6 h-full flex flex-col justify-between text-white">
                  <div className="flex justify-between items-start">
                    <div className="w-12 h-8 bg-gradient-to-r from-yellow-400 to-orange-400 rounded"></div>
                    <div className="text-right">
                      <p className="text-xs opacity-80">FOREX CARD</p>
                      <p className="text-sm font-semibold">Multi-Currency</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-xl font-mono tracking-wider mb-3">1234 5678 9123 4567</p>
                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-xs opacity-80 mb-1">CARDHOLDER</p>
                        <p className="text-sm font-medium">JOHN DOE</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs opacity-80 mb-1">VALID THRU</p>
                        <p className="text-sm font-medium">12/28</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Background card elements */}
              <div className="absolute -top-4 -left-4 w-72 h-48 bg-gradient-to-br from-purple-300 to-pink-300 rounded-2xl shadow-lg opacity-30 transform rotate-6"></div>
              <div className="absolute -bottom-4 -right-4 w-72 h-48 bg-gradient-to-br from-blue-300 to-indigo-300 rounded-2xl shadow-lg opacity-20 transform -rotate-6"></div>
            </div>
          </div>
          
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Customized And Control Your Own 
              <span className="text-teal-primary">Forex Card</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Take complete control of your international spending with our customizable 
              forex cards. Load multiple currencies, set spending limits, and monitor 
              transactions in real-time through our mobile app.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mb-3">
                  <CreditCard className="text-teal-primary w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1" data-testid="stat-cards-issued">
                  1240<span className="text-lg">+</span>
                </h3>
                <p className="text-gray-600 text-sm">Cards Issued</p>
              </div>
              
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mb-3">
                  <Users className="text-teal-primary w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1" data-testid="stat-active-users">
                  2340<span className="text-lg">+</span>
                </h3>
                <p className="text-gray-600 text-sm">Active Users</p>
              </div>
            </div>
            
            <Button 
              className="bg-teal-primary hover:bg-teal-secondary text-white px-8 py-3 rounded-full font-medium transition-colors"
              data-testid="button-apply-now"
            >
              Apply Now <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
