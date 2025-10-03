import { Heart, Users, Home, Phone, Mail, ArrowRight, Facebook, Twitter, Instagram, MapPin, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { useState } from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        {/* Top contact bar */}
        <div className="hope-gradient text-primary-foreground py-2">
          <div className="container mx-auto px-4">
            <div className="flex flex-col sm:flex-row justify-between items-center text-sm">
              <div className="flex flex-col sm:flex-row items-center space-y-1 sm:space-y-0 sm:space-x-4">
                <div className="flex items-center space-x-1">
                  <Phone className="h-3 w-3" />
                  <a href='tel:+2348166516516'</a>
                </div>
                <div className="flex items-center space-x-1">
                  <Mail className="h-3 w-3" />
                  <span className="hidden sm:inline">info@ladyatinukeorphanage.org</span>
                  <span className="sm:hidden">Contact Us</span>
                </div>
              </div>
              <div className="hidden md:flex items-center space-x-1">
                <Heart className="h-3 w-3 fill-current animate-gentle-pulse" />
                <span>Making a difference, one child at a time</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main navigation */}
        <nav className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link to="/" className="flex items-center space-x-2">
              <Heart className="h-6 w-6 md:h-8 md:w-8 text-primary fill-current animate-gentle-pulse" />
              <h1 className="text-sm md:text-xl font-bold text-primary">
                <span className="hidden lg:inline">Lady Atinuke Oyindamola Memorial Home</span>
                <span className="lg:hidden">Lady Atinuke Home</span>
              </h1>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
              <Link to="/" className="text-foreground hover:text-primary transition-colors text-sm xl:text-base">
                Home
              </Link>
              <Link to="/about" className="text-foreground hover:text-primary transition-colors text-sm xl:text-base">
                About
              </Link>
              <Link to="/services" className="text-foreground hover:text-primary transition-colors text-sm xl:text-base">
                Services
              </Link>
              <Link to="/programs" className="text-foreground hover:text-primary transition-colors text-sm xl:text-base">
                Programs
              </Link>
              <Link to="/get-involved" className="text-foreground hover:text-primary transition-colors text-sm xl:text-base">
                Get Involved
              </Link>
              <Link to="/stories" className="text-foreground hover:text-primary transition-colors text-sm xl:text-base">
                Stories
              </Link>
              
              <Link to="/contact" className="text-foreground hover:text-primary transition-colors text-sm xl:text-base">
                Contact
              </Link>
              <Link to="/donate">
                <Button className="hope-gradient hover:opacity-90 transition-opacity text-sm xl:text-base">
                  Donate Now
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="outline"
              size="icon"
              className="lg:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="lg:hidden mt-4 pb-4 border-t border-border">
              <div className="flex flex-col space-y-4 pt-4">
                <Link 
                  to="/" 
                  className="text-foreground hover:text-primary transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Home
                </Link>
                <Link 
                  to="/about" 
                  className="text-foreground hover:text-primary transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  About
                </Link>
                <Link 
                  to="/services" 
                  className="text-foreground hover:text-primary transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Services
                </Link>
                <Link 
                  to="/programs" 
                  className="text-foreground hover:text-primary transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Programs
                </Link>
                <Link 
                  to="/get-involved" 
                  className="text-foreground hover:text-primary transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Get Involved
                </Link>
                <Link 
                  to="/stories" 
                  className="text-foreground hover:text-primary transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Stories
                </Link>
                <Link 
                  to="/news" 
                  className="text-foreground hover:text-primary transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  News
                </Link>
                <Link 
                  to="/contact" 
                  className="text-foreground hover:text-primary transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Contact
                </Link>
                <Link to="/donate" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button className="w-full hope-gradient hover:opacity-90 transition-opacity">
                    Donate Now
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Main Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="hope-gradient text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="md:col-span-2 lg:col-span-1">
              <div className="flex items-center space-x-2 mb-4">
                <Heart className="h-6 w-6 fill-current animate-gentle-pulse" />
                <span className="font-bold text-lg">Lady Atinuke Memorial Home</span>
              </div>
              <p className="text-primary-foreground/90 mb-6 text-sm leading-relaxed">
                Dedicated to providing love, care, and opportunities for children with cerebral palsy, 
                epilepsy, down syndrome, autism, and other special needs.
              </p>
            
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-primary-foreground/80 text-sm">
                <li><Link to="/" className="hover:text-primary-foreground transition-colors">Home</Link></li>
                <li><Link to="/about" className="hover:text-primary-foreground transition-colors">About</Link></li>
                <li><Link to="/services" className="hover:text-primary-foreground transition-colors">Services</Link></li>
                <li><Link to="/programs" className="hover:text-primary-foreground transition-colors">Programs</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Get Involved</h4>
              <ul className="space-y-2 text-primary-foreground/80 text-sm">
                <li><Link to="/donate" className="hover:text-primary-foreground transition-colors">Donate</Link></li>
                <li><Link to="/get-involved" className="hover:text-primary-foreground transition-colors">Volunteer</Link></li>
                <li><Link to="/get-involved" className="hover:text-primary-foreground transition-colors">Sponsor a Child</Link></li>
                <li><Link to="/contact" className="hover:text-primary-foreground transition-colors">Partnership</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <span className="font-medium">Phone:</span> +234 816 651 6516
                </li>
                <li>
                  <span className="font-medium">Email:</span> <a href="mailto:elsieroseakerele@gmail.com" className="underline">elsieroseakerele@gmail.com</a>
                </li>
                <li>
                  <span className="font-medium">Address:</span> 4, David Akerele street, Elijah Bus Stop, Badagry, Lagos, Nigeria
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-primary-foreground/80 text-sm">
            <p>&copy; {new Date().getFullYear()} Lady Atinuke Oyindamola Memorial Home. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
