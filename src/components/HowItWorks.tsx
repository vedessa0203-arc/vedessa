import { Card, CardContent } from "@/components/ui/card";
import { Search, ShoppingBag, Truck, HeartHandshake } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Discover Your Needs",
    description: "Browse our wellness categories and find products tailored to your specific health goals",
    number: "01"
  },
  {
    icon: ShoppingBag,
    title: "Choose Premium Quality",
    description: "Select from our certified Ayurvedic formulations, all made with 100% natural ingredients",
    number: "02"
  },
  {
    icon: Truck,
    title: "Fast & Safe Delivery",
    description: "Enjoy free shipping on orders above ₹499, delivered right to your doorstep",
    number: "03"
  },
  {
    icon: HeartHandshake,
    title: "Experience Wellness",
    description: "Start your holistic health journey with authentic Ayurvedic wisdom",
    number: "04"
  },
];

export const HowItWorks = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">How It Works</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Your journey to holistic wellness in four simple steps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card
                key={step.title}
                className="relative overflow-hidden hover:shadow-lg transition-all duration-300 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="absolute top-0 right-0 text-8xl font-bold text-primary/5">
                  {step.number}
                </div>
                <CardContent className="p-6 relative z-10">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
