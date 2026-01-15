import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, Sparkles, Globe } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-serif-display font-bold mb-6 text-foreground leading-tight">
              Natural Moroccan Cosmetics for Global Markets
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              Premium beauty products crafted from authentic Moroccan ingredients, inspired by centuries of heritage and modern beauty standards.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/products"
                className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-3 rounded-lg font-semibold transition-all duration-300"
              >
                Discover Our Products
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/private-label"
                className="inline-flex items-center justify-center gap-2 border border-border hover:bg-muted px-8 py-3 rounded-lg font-semibold transition-all duration-300"
              >
                Become a Partner
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-accent/10 rounded-lg">
                  <Leaf className="w-8 h-8 text-accent" />
                </div>
              </div>
              <h3 className="text-xl font-serif-body font-semibold mb-2 text-foreground">Natural Ingredients</h3>
              <p className="text-muted-foreground">
                100% natural Moroccan ingredients sourced directly from local cooperatives.
              </p>
            </div>
            
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-accent/10 rounded-lg">
                  <Sparkles className="w-8 h-8 text-accent" />
                </div>
              </div>
              <h3 className="text-xl font-serif-body font-semibold mb-2 text-foreground">Premium Quality</h3>
              <p className="text-muted-foreground">
                Crafted with traditional methods combined with modern quality standards.
              </p>
            </div>
            
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-accent/10 rounded-lg">
                  <Globe className="w-8 h-8 text-accent" />
                </div>
              </div>
              <h3 className="text-xl font-serif-body font-semibold mb-2 text-foreground">Global Export</h3>
              <p className="text-muted-foreground">
                Ready for international distribution and B2B partnerships worldwide.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-serif-display font-bold mb-6 text-foreground">
            Ready to Partner With Us?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Whether you're a distributor, beauty professional, or brand looking for private label solutions, we're here to help.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-3 rounded-lg font-semibold transition-all duration-300"
          >
            Get in Touch
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
