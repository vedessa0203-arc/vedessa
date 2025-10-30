import { Card } from "@/components/ui/card";
import { Shield, Truck, Award, Leaf } from "lucide-react";

const benefits = [
  {
    icon: Leaf,
    title: "100% Natural",
    description: "Pure Ayurvedic formulations with no artificial additives",
  },
  {
    icon: Shield,
    title: "Quality Assured",
    description: "Certified and tested for safety and efficacy",
  },
  {
    icon: Award,
    title: "Expert Formulated",
    description: "Created by experienced Ayurvedic practitioners",
  },
  {
    icon: Truck,
    title: "Free Delivery",
    description: "Free shipping on all orders above ₹499",
  },
];

export const Benefits = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary text-secondary-foreground">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Choose Vedessa?</h2>
          <p className="text-xl text-secondary-foreground/80 max-w-2xl mx-auto">
            Experience the difference of authentic Ayurvedic wellness
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <Card
                key={benefit.title}
                className="p-6 text-center bg-background/10 backdrop-blur-sm border-secondary-foreground/20 hover:bg-background/20 transition-all duration-300 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex justify-center mb-4">
                  <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                </div>
                <h3 className="font-semibold text-lg mb-2">{benefit.title}</h3>
                <p className="text-secondary-foreground/70">{benefit.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
