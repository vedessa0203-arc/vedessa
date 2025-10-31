import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ShoppingCart, Star, ArrowRight } from "lucide-react";
import ashwagandhaImg from "@/assets/product-ashwagandha.jpg";
import turmericImg from "@/assets/product-turmeric.jpg";
import immunityImg from "@/assets/product-immunity.jpg";
import brahmiImg from "@/assets/product-brahmi.jpg";

const featuredProducts = [
  {
    id: 1,
    name: "Ashwagandha Supreme",
    description: "Premium stress relief and vitality supplement",
    price: 29.99,
    rating: 4.8,
    image: ashwagandhaImg,
    badge: "Bestseller"
  },
  {
    id: 2,
    name: "Golden Turmeric Plus",
    description: "Anti-inflammatory joint support formula",
    price: 24.99,
    rating: 4.9,
    image: turmericImg,
    badge: "Top Rated"
  },
  {
    id: 5,
    name: "Brahmi Memory Boost",
    description: "Enhance cognitive function naturally",
    price: 27.99,
    rating: 4.8,
    image: brahmiImg,
    badge: "New"
  },
  {
    id: 7,
    name: "Immunity Shield",
    description: "Powerful immune system booster",
    price: 26.99,
    rating: 4.9,
    image: immunityImg,
    badge: "Featured"
  },
];

export const FeaturedProducts = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Products</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover our most popular Ayurvedic wellness solutions
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {featuredProducts.map((product, index) => (
            <Card
              key={product.id}
              className="group hover:shadow-xl transition-all duration-300 overflow-hidden animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="p-0">
                <div className="relative overflow-hidden aspect-square">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold">
                    {product.badge}
                  </div>
                  <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm text-foreground px-3 py-1 rounded-full text-sm font-semibold">
                    ${product.price}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <div className="flex items-center gap-1 mb-2">
                  <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                  <span className="text-sm font-semibold">{product.rating}</span>
                </div>
                <CardTitle className="text-lg mb-2">{product.name}</CardTitle>
                <p className="text-sm text-muted-foreground">
                  {product.description}
                </p>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <Button className="w-full group-hover:bg-primary/90 transition-colors">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Add to Cart
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Link to="/products">
            <Button size="lg" variant="outline" className="text-lg px-8">
              View All Products
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
