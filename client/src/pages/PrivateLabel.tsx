import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';

export default function PrivateLabel() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-card">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-serif-display font-bold mb-6 text-foreground">
            Private Label & White Label Solutions
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Build your brand with our premium Moroccan cosmetics.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-4xl font-serif-display font-bold mb-6 text-foreground">
                What is Private Label?
              </h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Private label cosmetics allow you to create your own brand using our premium formulations and manufacturing expertise. Your logo, your packaging, your brand—backed by our quality and heritage.
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Perfect for distributors, beauty retailers, spas, and brands looking to expand their product lines with authentic, premium Moroccan cosmetics.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We handle the formulation, manufacturing, and quality control. You focus on building your brand.
              </p>
            </div>
            <div className="bg-gradient-to-br from-accent/10 to-accent/5 rounded-lg p-8 border border-accent/20">
              <h3 className="text-2xl font-serif-body font-semibold mb-6 text-foreground">
                Our Services
              </h3>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Custom formulation & development</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Packaging design & branding</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Quality testing & certification</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Bulk manufacturing</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Export & logistics support</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="mb-20">
            <h2 className="text-4xl font-serif-display font-bold mb-12 text-foreground text-center">
              Why Choose Soraya'z for Private Label?
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="border border-border rounded-lg p-6">
                <h3 className="text-xl font-serif-body font-semibold mb-3 text-foreground">
                  Heritage & Authenticity
                </h3>
                <p className="text-muted-foreground">
                  Decades of expertise in Moroccan cosmetics. Your brand gets the authenticity and heritage that customers trust.
                </p>
              </div>
              <div className="border border-border rounded-lg p-6">
                <h3 className="text-xl font-serif-body font-semibold mb-3 text-foreground">
                  Premium Quality
                </h3>
                <p className="text-muted-foreground">
                  100% natural ingredients, rigorous testing, and international certifications. Your products meet the highest standards.
                </p>
              </div>
              <div className="border border-border rounded-lg p-6">
                <h3 className="text-xl font-serif-body font-semibold mb-3 text-foreground">
                  Competitive Pricing
                </h3>
                <p className="text-muted-foreground">
                  Direct manufacturing and fair pricing. Maximize your margins while offering premium products.
                </p>
              </div>
              <div className="border border-border rounded-lg p-6">
                <h3 className="text-xl font-serif-body font-semibold mb-3 text-foreground">
                  Flexible MOQs
                </h3>
                <p className="text-muted-foreground">
                  Minimum order quantities that work for your business, whether you're starting small or scaling up.
                </p>
              </div>
              <div className="border border-border rounded-lg p-6">
                <h3 className="text-xl font-serif-body font-semibold mb-3 text-foreground">
                  Global Support
                </h3>
                <p className="text-muted-foreground">
                  Export expertise, logistics support, and compliance with international regulations.
                </p>
              </div>
              <div className="border border-border rounded-lg p-6">
                <h3 className="text-xl font-serif-body font-semibold mb-3 text-foreground">
                  Dedicated Partnership
                </h3>
                <p className="text-muted-foreground">
                  A dedicated team to support your brand growth, from development to delivery.
                </p>
              </div>
            </div>
          </div>

          {/* Process */}
          <div className="bg-card rounded-lg p-8 md:p-12 mb-20">
            <h2 className="text-3xl font-serif-display font-bold mb-8 text-foreground">
              Our Private Label Process
            </h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-accent text-accent-foreground font-semibold">
                    1
                  </div>
                </div>
                <div>
                  <h3 className="font-serif-body font-semibold text-foreground mb-2">Consultation</h3>
                  <p className="text-muted-foreground">
                    We discuss your brand vision, target market, and product requirements.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-accent text-accent-foreground font-semibold">
                    2
                  </div>
                </div>
                <div>
                  <h3 className="font-serif-body font-semibold text-foreground mb-2">Formulation</h3>
                  <p className="text-muted-foreground">
                    Our experts develop custom formulations tailored to your specifications.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-accent text-accent-foreground font-semibold">
                    3
                  </div>
                </div>
                <div>
                  <h3 className="font-serif-body font-semibold text-foreground mb-2">Sampling</h3>
                  <p className="text-muted-foreground">
                    We provide samples for your approval and feedback.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-accent text-accent-foreground font-semibold">
                    4
                  </div>
                </div>
                <div>
                  <h3 className="font-serif-body font-semibold text-foreground mb-2">Packaging & Branding</h3>
                  <p className="text-muted-foreground">
                    We work with you on packaging design, labeling, and branding.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-accent text-accent-foreground font-semibold">
                    5
                  </div>
                </div>
                <div>
                  <h3 className="font-serif-body font-semibold text-foreground mb-2">Production & Quality Control</h3>
                  <p className="text-muted-foreground">
                    Manufacturing and rigorous testing to ensure premium quality.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-accent text-accent-foreground font-semibold">
                    6
                  </div>
                </div>
                <div>
                  <h3 className="font-serif-body font-semibold text-foreground mb-2">Delivery & Support</h3>
                  <p className="text-muted-foreground">
                    Shipping, logistics, and ongoing support for your brand.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <h2 className="text-3xl font-serif-display font-bold mb-6 text-foreground">
              Ready to Launch Your Brand?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's discuss how we can help you create premium Moroccan cosmetics under your brand name.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-3 rounded-lg font-semibold transition-all duration-300"
            >
              Request Private Label Information
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
