import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Star } from "lucide-react";
import ashwagandhaImg from "@/assets/product-ashwagandha.jpg";
import turmericImg from "@/assets/product-turmeric.jpg";
import triphalaImg from "@/assets/product-triphala.jpg";
import teaImg from "@/assets/product-tea.jpg";
import brahmiImg from "@/assets/product-brahmi.jpg";
import digestiveImg from "@/assets/product-digestive.jpg";
import immunityImg from "@/assets/product-immunity.jpg";
import heartImg from "@/assets/product-heart.jpg";

const products = [
  {
    id: 1,
    name: "Ashwagandha Supreme",
    description: "Premium stress relief and vitality supplement",
    price: 29.99,
    rating: 4.8,
    image: ashwagandhaImg,
    category: "Brain Wellness"
  },
  {
    id: 2,
    name: "Golden Turmeric Plus",
    description: "Anti-inflammatory joint support formula",
    price: 24.99,
    rating: 4.9,
    image: turmericImg,
    category: "Daily Vitality"
  },
  {
    id: 3,
    name: "Triphala Digestive Blend",
    description: "Traditional digestive health support",
    price: 19.99,
    rating: 4.7,
    image: triphalaImg,
    category: "Digestive Health"
  },
  {
    id: 4,
    name: "Herbal Wellness Tea",
    description: "Calming blend for daily relaxation",
    price: 15.99,
    rating: 4.6,
    image: teaImg,
    category: "Daily Vitality"
  },
  {
    id: 5,
    name: "Brahmi Memory Boost",
    description: "Enhance cognitive function naturally",
    price: 27.99,
    rating: 4.8,
    image: brahmiImg,
    category: "Brain Wellness"
  },
  {
    id: 6,
    name: "Digestive Harmony",
    description: "Complete digestive system support",
    price: 22.99,
    rating: 4.7,
    image: digestiveImg,
    category: "Digestive Health"
  },
  {
    id: 7,
    name: "Immunity Shield",
    description: "Powerful immune system booster",
    price: 26.99,
    rating: 4.9,
    image: immunityImg,
    category: "Immunity Boost"
  },
  {
    id: 8,
    name: "Heart Health Formula",
    description: "Support cardiovascular wellness",
    price: 31.99,
    rating: 4.8,
    image: heartImg,
    category: "Cardiac Care"
  },
];

export const Products = () => {
  return (
    <section id="products" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Products</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover our premium collection of authentic Ayurvedic supplements
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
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
                  <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                    ${product.price}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <div className="flex items-center gap-1 mb-2">
                  <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                  <span className="text-sm font-semibold">{product.rating}</span>
                  <span className="text-xs text-muted-foreground ml-1">
                    ({Math.floor(Math.random() * 500) + 100} reviews)
                  </span>
                </div>
                <CardTitle className="text-lg mb-2">{product.name}</CardTitle>
                <p className="text-sm text-muted-foreground mb-2">
                  {product.description}
                </p>
                <span className="inline-block text-xs bg-accent text-accent-foreground px-2 py-1 rounded">
                  {product.category}
                </span>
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
      </div>
    </section>
  );
};
