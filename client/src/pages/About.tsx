export default function About() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-card">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-serif-display font-bold mb-6 text-foreground">
            Our Story
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Rooted in Moroccan heritage, driven by global ambition.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-4xl font-serif-display font-bold mb-6 text-foreground">
                Tradition Meets Innovation
              </h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Soraya'z Cosmetics was born from a passion for Moroccan beauty traditions and a vision to share these treasures with the world. For generations, Moroccan women have relied on natural ingredients from their land—argan oil, black soap, prickly pear, and herbal extracts—to maintain radiant, healthy skin.
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                We honor these ancestral rituals while embracing modern cosmetic science, creating premium products that are both effective and authentic.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Every product is carefully formulated, rigorously tested, and crafted with the highest standards of quality and safety.
              </p>
            </div>
            <div className="bg-gradient-to-br from-accent/10 to-accent/5 rounded-lg p-8 border border-accent/20">
              <div className="space-y-4">
                <div>
                  <h3 className="font-serif-body font-semibold text-foreground mb-2">Our Mission</h3>
                  <p className="text-sm text-muted-foreground">
                    To bring authentic Moroccan beauty to international markets through premium, natural cosmetics.
                  </p>
                </div>
                <div>
                  <h3 className="font-serif-body font-semibold text-foreground mb-2">Our Values</h3>
                  <p className="text-sm text-muted-foreground">
                    Quality, authenticity, sustainability, and respect for Moroccan heritage and local communities.
                  </p>
                </div>
                <div>
                  <h3 className="font-serif-body font-semibold text-foreground mb-2">Our Commitment</h3>
                  <p className="text-sm text-muted-foreground">
                    Ethical sourcing, fair trade practices, and support for local Moroccan cooperatives.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Key Ingredients */}
          <div className="mb-16">
            <h2 className="text-4xl font-serif-display font-bold mb-12 text-foreground text-center">
              Our Key Ingredients
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="border border-border rounded-lg p-6">
                <h3 className="text-xl font-serif-body font-semibold mb-3 text-foreground">Argan Oil</h3>
                <p className="text-muted-foreground">
                  Liquid gold from Morocco. Rich in vitamin E and antioxidants, argan oil is the cornerstone of our skincare line, providing deep hydration and anti-aging benefits.
                </p>
              </div>
              <div className="border border-border rounded-lg p-6">
                <h3 className="text-xl font-serif-body font-semibold mb-3 text-foreground">Black Soap</h3>
                <p className="text-muted-foreground">
                  A centuries-old Moroccan ritual. Made from olive oil and black olives, it deeply cleanses and renews skin while respecting its natural balance.
                </p>
              </div>
              <div className="border border-border rounded-lg p-6">
                <h3 className="text-xl font-serif-body font-semibold mb-3 text-foreground">Prickly Pear</h3>
                <p className="text-muted-foreground">
                  Desert plant with powerful antioxidant properties. Protects skin from environmental damage and promotes a radiant, youthful complexion.
                </p>
              </div>
              <div className="border border-border rounded-lg p-6">
                <h3 className="text-xl font-serif-body font-semibold mb-3 text-foreground">Herbal Extracts</h3>
                <p className="text-muted-foreground">
                  Carefully selected Moroccan herbs and spices with proven skincare benefits. Each extract is chosen for its efficacy and purity.
                </p>
              </div>
            </div>
          </div>

          {/* Export & B2B */}
          <div className="bg-card rounded-lg p-8 md:p-12">
            <h2 className="text-3xl font-serif-display font-bold mb-6 text-foreground">
              Export & B2B Ready
            </h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Soraya'z Cosmetics is fully equipped for international distribution. Our products meet international quality standards, are certified for export, and available for bulk orders, private label solutions, and B2B partnerships.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Whether you're a distributor, beauty professional, or brand looking to expand your portfolio, we're your trusted partner for premium Moroccan cosmetics.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
