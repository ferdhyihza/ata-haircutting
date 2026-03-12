import React from 'react';
import { Phone, Mail, MapPin, Instagram } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const contactInfo = [
    { icon: Phone, text: '+62812 3456 7890', href: 'https://wa.me/6281234567890' },
    { icon: Mail, text: 'info@atahaircutting.com', href: 'mailto:info@atahaircutting.com' },
    { icon: MapPin, text: 'Jl. Pinang Tengah, Dandong, Kec. Srengat, Kabupaten Blitar, Jawa Timur 66152', href: 'https://maps.app.goo.gl/Pi8HHveFGscuaX9t8' }
  ];

  const socialLinks = [
    { icon: Instagram, href: 'https://www.instagram.com/ata_haircutting', label: 'Instagram' },
    // { icon: TikTok, href: 'https://www.tiktok.com/@ata.haircutting', label: 'TikTok' }
  ];

  return (
    <footer id="contact" className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          {/* Contact Information */}
          <div>
            <h3 className="font-heading text-3xl font-bold mb-6">Contact Us</h3>
            <div className="space-y-4">
              {contactInfo.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="flex items-center space-x-3 hover:text-muted transition-colors"
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.text}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Social Media Links */}
          <div>
            <h3 className="font-heading text-3xl font-bold mb-6">Follow Us</h3>
            <div className="flex space-x-6">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="hover:text-muted transition-colors"
                >
                  <social.icon className="h-8 w-8" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-background/20 pt-8 text-center">
          <p className="text-sm">
            © {currentYear} ATA Haircutting. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;