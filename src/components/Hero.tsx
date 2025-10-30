import { Button } from "@/components/ui/button";
import { ArrowRight, Leaf } from "lucide-react";
import heroImage from "@/assets/hero-wellness.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background/98 via-background/95 to-background/80" />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/50 backdrop-blur-sm mb-6">
            <Leaf className="w-4 h-4 text-secondary" />
            <span className="text-sm font-medium text-secondary">100% Pure & Natural Ayurvedic Products</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Discover the
            <span className="block text-primary">Ancient Wisdom</span>
            of Ayurveda
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Experience holistic wellness with Vedessa's premium collection of authentic 
            Ayurvedic formulations, crafted with time-honored traditions and pure herbal ingredients.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all">
              Shop Collection
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 bg-background/50 backdrop-blur-sm">
              Learn More
            </Button>
          </div>
        </div>
      </div>

      {/* Floating Element */}
      <div className="absolute bottom-10 right-10 hidden lg:block animate-float">
        <div className="w-32 h-32 rounded-full bg-primary/10 backdrop-blur-sm flex items-center justify-center">
          <Leaf className="w-16 h-16 text-primary" />
        </div>
      </div>
    </section>
  );
};
