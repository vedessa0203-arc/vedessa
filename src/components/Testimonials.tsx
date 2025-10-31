import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    location: "Mumbai, India",
    rating: 5,
    text: "Vedessa's Ashwagandha has completely transformed my stress levels. After just two weeks, I feel more balanced and energized throughout the day.",
    product: "Ashwagandha Supreme"
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    location: "Delhi, India",
    rating: 5,
    text: "The quality of these products is exceptional. My joint pain has significantly reduced after using the Turmeric Plus supplement. Highly recommend!",
    product: "Golden Turmeric Plus"
  },
  {
    id: 3,
    name: "Anita Patel",
    location: "Bangalore, India",
    rating: 5,
    text: "I've tried many Ayurvedic brands, but Vedessa stands out. The purity and effectiveness are unmatched. My immunity has never been better.",
    product: "Immunity Shield"
  },
  {
    id: 4,
    name: "Vikram Singh",
    location: "Jaipur, India",
    rating: 5,
    text: "Outstanding customer service and authentic products. The Brahmi supplement has really helped improve my focus and memory.",
    product: "Brahmi Memory Boost"
  },
];

export const Testimonials = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-accent/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">What Our Customers Say</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real stories from people who transformed their wellness journey with Vedessa
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card
              key={testimonial.id}
              className="hover:shadow-lg transition-all duration-300 animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <Quote className="w-10 h-10 text-primary/20 mb-4" />
                
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-500 text-amber-500" />
                  ))}
                </div>

                <p className="text-muted-foreground mb-4 leading-relaxed">
                  "{testimonial.text}"
                </p>

                <div className="border-t border-border pt-4">
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  <p className="text-xs text-primary mt-2">Verified Purchase: {testimonial.product}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
