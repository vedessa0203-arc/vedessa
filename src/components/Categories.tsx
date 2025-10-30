import { Card } from "@/components/ui/card";
import { Brain, Heart, Leaf, Eye, Users, Sparkles, Activity, Moon } from "lucide-react";

const categories = [
  { name: "Brain Wellness", icon: Brain, color: "text-purple-600" },
  { name: "Cardiac Care", icon: Heart, color: "text-red-500" },
  { name: "Daily Vitality", icon: Sparkles, color: "text-amber-500" },
  { name: "Digestive Health", icon: Activity, color: "text-orange-500" },
  { name: "Eye Care", icon: Eye, color: "text-blue-500" },
  { name: "Immunity Boost", icon: Leaf, color: "text-green-600" },
  { name: "Men's Wellness", icon: Users, color: "text-indigo-600" },
  { name: "Women's Health", icon: Moon, color: "text-pink-500" },
];

export const Categories = () => {
  return (
    <section id="categories" className="py-20 px-4 sm:px-6 lg:px-8 bg-accent/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Wellness Categories</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Find the perfect Ayurvedic solution for your specific health needs
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card
                key={category.name}
                className="group p-6 hover:shadow-lg transition-all duration-300 cursor-pointer border-2 hover:border-primary bg-card hover:scale-105 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                    <Icon className={`w-8 h-8 ${category.color} group-hover:scale-110 transition-transform`} />
                  </div>
                  <h3 className="font-semibold text-lg">{category.name}</h3>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
