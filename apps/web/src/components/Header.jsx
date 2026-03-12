
import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet.jsx';
import { useToast } from '@/hooks/use-toast';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const handleBooking = () => {
    toast({
      title: "🚧 Booking Feature Coming Soon",
      description: "This feature isn't implemented yet—but don't worry! 🚀"
    });
  };

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Services', href: '#services' },
    { name: 'Location', href: '#location' },
    { name: 'Contact', href: '#contact' }
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#hero" className="flex items-center space-x-3" onClick={(e) => handleNavClick(e, '#hero')}>
            <img 
              src="https://horizons-cdn.hostinger.com/62e969a1-839a-40dd-9445-1fb750e5315b/21196f7bb01296d3b6e89ff0b538d98a.png" 
              alt="ATA Haircutting Logo" 
              className="h-12 w-auto"
            />
            <span className="font-heading text-2xl font-bold text-foreground">ATA HAIRCUTTING</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-foreground hover:text-muted-foreground transition-colors font-medium"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Booking Button */}
          <Button 
            onClick={handleBooking}
            className="hidden md:inline-flex bg-foreground text-background hover:bg-foreground/90"
          >
            Book Now
          </Button>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col space-y-6 mt-8">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-2xl font-heading font-bold text-foreground hover:text-muted-foreground transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
                <Button 
                  onClick={() => {
                    handleBooking();
                    setIsOpen(false);
                  }}
                  className="w-full bg-foreground text-background hover:bg-foreground/90 mt-4"
                  size="lg"
                >
                  Book Now
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
