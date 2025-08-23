import { Button } from "@/components/ui/button";
import { CheckCircle, Wallet } from "lucide-react";

const benefits = [
  "Zero Markup on Currency Conversion",
  "24/7 Global Customer Support", 
  "Best Exchange Rates Available"
];

export default function BenefitsSection() {
  return (
    <section className="py-16 lg:py-24 bg-teal-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <div className="mb-12 lg:mb-0">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              The Most Comfortable Way To Make International Payments
            </h2>
            <p className="text-lg text-teal-50 mb-8 leading-relaxed">
              Experience hassle-free international transactions with competitive exchange rates, 
              zero markup fees, and global acceptance. Our forex cards provide the most 
              convenient way to manage your overseas expenses.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center justify-between py-2">
                <span className="text-teal-100">Saving You Time</span>
                <span className="font-semibold">90%</span>
              </div>
              <div className="w-full bg-teal-600 rounded-full h-2">
                <div className="bg-white h-2 rounded-full" style={{ width: '90%' }}></div>
              </div>
              
              <div className="flex items-center justify-between py-2">
                <span className="text-teal-100">Trusted Company</span>
                <span className="font-semibold">94%</span>
              </div>
              <div className="w-full bg-teal-600 rounded-full h-2">
                <div className="bg-white h-2 rounded-full" style={{ width: '94%' }}></div>
              </div>
            </div>
            
            <div className="space-y-3 mb-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center">
                  <CheckCircle className="mr-3 w-5 h-5 text-teal-200" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
            
            <div className="bg-white rounded-2xl p-6 text-gray-900 inline-block mb-8">
              <div className="flex items-center mb-2">
                <Wallet className="text-teal-primary w-6 h-6 mr-3" />
                <h3 className="font-semibold">Multi-Currency Wallet</h3>
              </div>
              <p className="text-sm text-gray-600">
                Load and manage multiple currencies in your digital wallet for seamless international transactions.
              </p>
            </div>
            
            <div>
              <Button 
                className="bg-white text-teal-primary hover:bg-teal-50 px-8 py-3 rounded-full font-medium transition-colors"
                data-testid="button-learn-more-benefits"
              >
                Learn More
              </Button>
            </div>
          </div>
          
          <div className="relative">
            {/* Multiple forex cards showcasing international usage */}
            <div className="grid grid-cols-2 gap-4 transform rotate-3">
              <div className="space-y-4">
                <div className="w-full h-32 bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl shadow-lg relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-black/10 to-transparent"></div>
                  <div className="p-4 h-full flex flex-col justify-between text-white">
                    <div className="w-8 h-5 bg-gradient-to-r from-yellow-400 to-orange-400 rounded"></div>
                    <p className="text-sm font-mono">9123 4567</p>
                  </div>
                </div>
                <div className="w-full h-32 bg-gradient-to-br from-blue-400 to-indigo-400 rounded-xl shadow-lg relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-black/10 to-transparent"></div>
                  <div className="p-4 h-full flex flex-col justify-between text-white">
                    <div className="w-8 h-5 bg-gradient-to-r from-yellow-400 to-orange-400 rounded"></div>
                    <p className="text-sm font-mono">4567 8910</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="w-full h-32 bg-gradient-to-br from-green-400 to-teal-400 rounded-xl shadow-lg relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-black/10 to-transparent"></div>
                  <div className="p-4 h-full flex flex-col justify-between text-white">
                    <div className="w-8 h-5 bg-gradient-to-r from-yellow-400 to-orange-400 rounded"></div>
                    <p className="text-sm font-mono">1234 5678</p>
                  </div>
                </div>
                <div className="w-full h-32 bg-gradient-to-br from-orange-400 to-red-400 rounded-xl shadow-lg relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-black/10 to-transparent"></div>
                  <div className="p-4 h-full flex flex-col justify-between text-white">
                    <div className="w-8 h-5 bg-gradient-to-r from-yellow-400 to-orange-400 rounded"></div>
                    <p className="text-sm font-mono">6789 0123</p>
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
