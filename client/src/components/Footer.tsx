import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-serif-display font-bold mb-4">Soraya'z</h3>
            <p className="text-sm opacity-80">
              Premium Moroccan natural cosmetics for global markets.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="opacity-80 hover:opacity-100 transition-opacity">About Us</Link></li>
              <li><Link to="/products" className="opacity-80 hover:opacity-100 transition-opacity">Products</Link></li>
              <li><Link to="/private-label" className="opacity-80 hover:opacity-100 transition-opacity">Private Label</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="mailto:sales@sorayazcosmetics.com" className="opacity-80 hover:opacity-100 transition-opacity">sales@sorayazcosmetics.com</a></li>
              <li><a href="https://wa.me/212677092060" target="_blank" rel="noopener noreferrer" className="opacity-80 hover:opacity-100 transition-opacity">WhatsApp</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="opacity-80 hover:opacity-100 transition-opacity">Privacy Policy</a></li>
              <li><a href="#" className="opacity-80 hover:opacity-100 transition-opacity">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-background/20 pt-8 text-center text-sm opacity-80">
          <p>&copy; {currentYear} Soraya'z Cosmetics. All rights reserved.</p>
          <p className="mt-2">Premium natural Moroccan cosmetics for international markets.</p>
        </div>
      </div>
    </footer>
  );
}
