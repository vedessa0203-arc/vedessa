import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { toast } from 'sonner';

interface Ingredient {
  id: string;
  name: string;
  sanskrit_name: string | null;
  description: string;
  benefits: string[] | null;
  dosha_effects: string | null;
  image_url: string | null;
  slug: string;
}

export default function Ingredients() {
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [filteredIngredients, setFilteredIngredients] = useState<Ingredient[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadIngredients();
  }, []);

  useEffect(() => {
    if (searchQuery) {
      const filtered = ingredients.filter(
        (ingredient) =>
          ingredient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          ingredient.sanskrit_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          ingredient.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredIngredients(filtered);
    } else {
      setFilteredIngredients(ingredients);
    }
  }, [searchQuery, ingredients]);

  const loadIngredients = async () => {
    try {
      const { data, error } = await supabase
        .from('ingredients')
        .select('*')
        .order('name', { ascending: true });

      if (error) throw error;
      setIngredients(data || []);
      setFilteredIngredients(data || []);
    } catch (error) {
      console.error('Error loading ingredients:', error);
      toast.error('Failed to load ingredients');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">Loading ingredients...</p>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-primary/5 to-background py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Ingredient Library
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Explore the ancient wisdom of Ayurvedic herbs and natural ingredients
              </p>
              
              {/* Search Bar */}
              <div className="relative max-w-md mx-auto">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                <Input
                  type="text"
                  placeholder="Search ingredients..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Ingredients Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            {filteredIngredients.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No ingredients found matching your search.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredIngredients.map((ingredient) => (
                  <Card key={ingredient.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="aspect-video relative overflow-hidden bg-accent">
                      <img
                        src={ingredient.image_url || '/placeholder.svg'}
                        alt={ingredient.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <CardContent className="p-6">
                      <div className="mb-4">
                        <h3 className="text-2xl font-bold mb-2">{ingredient.name}</h3>
                        {ingredient.sanskrit_name && (
                          <p className="text-sm text-muted-foreground italic">
                            Sanskrit: {ingredient.sanskrit_name}
                          </p>
                        )}
                      </div>

                      <p className="text-muted-foreground mb-4 line-clamp-3">
                        {ingredient.description}
                      </p>

                      {ingredient.dosha_effects && (
                        <div className="mb-4">
                          <Badge variant="secondary">{ingredient.dosha_effects}</Badge>
                        </div>
                      )}

                      {ingredient.benefits && ingredient.benefits.length > 0 && (
                        <div className="mb-4">
                          <h4 className="font-semibold mb-2 text-sm">Key Benefits:</h4>
                          <ul className="space-y-1">
                            {ingredient.benefits.slice(0, 3).map((benefit, index) => (
                              <li key={index} className="text-sm text-muted-foreground">
                                • {benefit}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-primary/5">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4">Experience These Ingredients</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Discover products featuring these powerful Ayurvedic herbs
              </p>
              <Link to="/products">
                <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors">
                  Browse Products
                </button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
