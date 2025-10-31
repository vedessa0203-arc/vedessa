import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold mb-4 font-serif text-primary">Vedessa</h2>
            <p className="text-secondary-foreground/80 mb-4">
              Your trusted source for authentic Ayurvedic wellness products.
            </p>
            <div className="flex space-x-3">
              <Button variant="ghost" size="icon" className="hover:text-primary">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:text-primary">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:text-primary">
                <Twitter className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:text-primary">
                <Youtube className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/about" className="text-secondary-foreground/80 hover:text-primary transition-colors">About Us</a></li>
              <li><a href="/products" className="text-secondary-foreground/80 hover:text-primary transition-colors">Products</a></li>
              <li><a href="/ingredients" className="text-secondary-foreground/80 hover:text-primary transition-colors">Ingredients</a></li>
              <li><a href="/contact" className="text-secondary-foreground/80 hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Support</h3>
            <ul className="space-y-2">
              <li><a href="/faq" className="text-secondary-foreground/80 hover:text-primary transition-colors">FAQ</a></li>
              <li><a href="/terms" className="text-secondary-foreground/80 hover:text-primary transition-colors">Terms & Conditions</a></li>
              <li><a href="/privacy" className="text-secondary-foreground/80 hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="/contact" className="text-secondary-foreground/80 hover:text-primary transition-colors">Returns</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Mail className="h-5 w-5 text-primary mt-0.5" />
                <span className="text-secondary-foreground/80">support@vedessa.com</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="h-5 w-5 text-primary mt-0.5" />
                <span className="text-secondary-foreground/80">+91 1800-XXX-XXXX</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 text-primary mt-0.5" />
                <span className="text-secondary-foreground/80">India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/20 pt-8 text-center text-secondary-foreground/70">
          <p>&copy; 2025 Vedessa. All rights reserved. | Crafted with ancient wisdom and modern care.</p>
        </div>
      </div>
    </footer>
  );
};
