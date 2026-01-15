import { Leaf, Droplet, Sparkles } from 'lucide-react';

const products = {
  skincare: [
    {
      name: "Black Soap",
      description: "Traditional Moroccan cleansing soap made from olive oil and black olives. Deep cleanses while respecting skin's natural balance.",
      benefits: ["Deep cleansing", "Natural exfoliation", "Skin renewal"]
    },
    {
      name: "Argan Oil",
      description: "Pure, cold-pressed argan oil rich in vitamin E and antioxidants. Perfect for face, hair, and body.",
      benefits: ["Deep hydration", "Anti-aging", "Radiant glow"]
    },
    {
      name: "Moroccan Ghassoul Clay",
      description: "Mineral-rich clay from the Atlas Mountains. Detoxifies and purifies skin naturally.",
      benefits: ["Detoxification", "Pore cleansing", "Oil control"]
    },
    {
      name: "Rose Water",
      description: "Distilled from Moroccan roses. Refreshing toner with antioxidant and soothing properties.",
      benefits: ["Hydration", "Soothing", "Antioxidant protection"]
    }
  ],
  haircare: [
    {
      name: "Argan Oil Hair Treatment",
      description: "Nourishing hair oil that repairs damage, adds shine, and provides deep conditioning.",
      benefits: ["Shine enhancement", "Damage repair", "Frizz control"]
    },
    {
      name: "Herbal Hair Mask",
      description: "Rich conditioning mask with Moroccan herbs. Restores vitality and strength to hair.",
      benefits: ["Deep conditioning", "Strength", "Shine"]
    }
  ],
  traditional: [
    {
      name: "Kessa Gloves",
      description: "Traditional Moroccan exfoliating gloves. Essential for the authentic hammam experience.",
      benefits: ["Exfoliation", "Skin renewal", "Traditional ritual"]
    },
    {
      name: "Tabrima - Herbal Body Scrub",
      description: "Traditional Moroccan body scrub with herbs and natural exfoliants. Used in hammams for centuries.",
      benefits: ["Full body exfoliation", "Skin softening", "Traditional beauty ritual"]
    },
    {
      name: "Moroccan Henna",
      description: "Natural henna for hair and body art. Pure, chemical-free, traditional Moroccan quality.",
      benefits: ["Natural coloring", "Hair strengthening", "Traditional beauty"]
    }
  ]
};

export default function Products() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-card">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-serif-display font-bold mb-6 text-foreground">
            Our Products
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Premium natural cosmetics crafted from authentic Moroccan ingredients.
          </p>
        </div>
      </section>

      {/* Products */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          {/* Skincare */}
          <div className="mb-20">
            <div className="flex items-center gap-3 mb-12">
              <Leaf className="w-8 h-8 text-accent" />
              <h2 className="text-4xl font-serif-display font-bold text-foreground">Skincare</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {products.skincare.map((product, idx) => (
                <div key={idx} className="border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                  <h3 className="text-xl font-serif-body font-semibold mb-2 text-foreground">
                    {product.name}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {product.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.benefits.map((benefit, bidx) => (
                      <span key={bidx} className="text-xs bg-accent/10 text-accent px-3 py-1 rounded-full">
                        {benefit}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Haircare */}
          <div className="mb-20">
            <div className="flex items-center gap-3 mb-12">
              <Droplet className="w-8 h-8 text-accent" />
              <h2 className="text-4xl font-serif-display font-bold text-foreground">Haircare</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {products.haircare.map((product, idx) => (
                <div key={idx} className="border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                  <h3 className="text-xl font-serif-body font-semibold mb-2 text-foreground">
                    {product.name}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {product.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.benefits.map((benefit, bidx) => (
                      <span key={bidx} className="text-xs bg-accent/10 text-accent px-3 py-1 rounded-full">
                        {benefit}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Traditional */}
          <div>
            <div className="flex items-center gap-3 mb-12">
              <Sparkles className="w-8 h-8 text-accent" />
              <h2 className="text-4xl font-serif-display font-bold text-foreground">Traditional Moroccan Beauty</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {products.traditional.map((product, idx) => (
                <div key={idx} className="border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                  <h3 className="text-xl font-serif-body font-semibold mb-2 text-foreground">
                    {product.name}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {product.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.benefits.map((benefit, bidx) => (
                      <span key={bidx} className="text-xs bg-accent/10 text-accent px-3 py-1 rounded-full">
                        {benefit}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quality Assurance */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-serif-display font-bold mb-12 text-foreground text-center">
            Quality & Safety
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <h3 className="text-xl font-serif-body font-semibold mb-3 text-foreground">100% Natural</h3>
              <p className="text-muted-foreground">
                All ingredients are naturally sourced from Morocco, with no harmful chemicals or artificial additives.
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-serif-body font-semibold mb-3 text-foreground">Rigorously Tested</h3>
              <p className="text-muted-foreground">
                Every batch is tested for safety, purity, and efficacy according to international standards.
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-serif-body font-semibold mb-3 text-foreground">Export Ready</h3>
              <p className="text-muted-foreground">
                Certified for international distribution and compliant with global cosmetic regulations.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
