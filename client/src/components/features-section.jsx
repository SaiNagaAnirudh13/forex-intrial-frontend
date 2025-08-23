import { Button } from "@/components/ui/button";
import { ArrowRight, Award, Eye, Clock, Headphones } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Certified",
    description: "RBI approved and certified forex card provider with highest security standards and regulatory compliance.",
  },
  {
    icon: Eye,
    title: "Transparent",
    description: "No hidden charges or markup fees. Get complete transparency in all your international transactions.",
  },
  {
    icon: Clock,
    title: "Fast Apply",
    description: "Quick and easy application process. Get your forex card approved and delivered within 24-48 hours.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Round-the-clock customer support for all your forex card needs. Global assistance whenever you need it.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <div className="mb-12 lg:mb-0">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Forex Solutions That Work Around You in 
              <span className="text-teal-primary"> Easy Way</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our comprehensive forex card solutions are designed to make your international 
              transactions seamless and cost-effective. Experience the freedom of global 
              payments with competitive rates and unmatched security.
            </p>
            <Button 
              className="bg-teal-primary hover:bg-teal-secondary text-white px-8 py-3 rounded-full font-medium transition-colors"
              data-testid="button-more-features"
            >
              More Features <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-shadow"
                data-testid={`card-feature-${feature.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="text-teal-primary w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 mb-4">{feature.description}</p>
                <a 
                  href="#" 
                  className="text-teal-primary hover:text-teal-secondary font-medium inline-flex items-center"
                  data-testid={`link-learn-more-${feature.title.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  Learn More <ArrowRight className="ml-1 w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
