
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button.jsx';
import { useToast } from '@/hooks/use-toast';
import LocationSection from '@/components/LocationSection.jsx';

const HomePage = () => {
  const { toast } = useToast();

  const handleBooking = () => {
    toast({
      title: "🚧 Booking Feature Coming Soon",
      description: "This feature isn't implemented yet—but don't worry! 🚀"
    });
  };

  const galleryImages = [
    {
      url: 'https://horizons-cdn.hostinger.com/62e969a1-839a-40dd-9445-1fb750e5315b/6890566c9b707a87eccb596a01709085.png',
      alt: 'Modern fade haircut with clean lines and precision styling'
    },
    {
      url: 'https://horizons-cdn.hostinger.com/62e969a1-839a-40dd-9445-1fb750e5315b/8681add9c145f19d5169cce8ad9ad9c7.png',
      alt: 'Classic gentleman\'s haircut with side part and professional finish'
    },
    {
      url: 'https://horizons-cdn.hostinger.com/62e969a1-839a-40dd-9445-1fb750e5315b/0759aa3f2a31184077e6d1d72be74fc3.png',
      alt: 'Contemporary textured crop hairstyle with natural movement'
    },
    {
      url: 'https://horizons-cdn.hostinger.com/62e969a1-839a-40dd-9445-1fb750e5315b/7fa2eeba99432aeac7ba7beaaf2a5c11.png',
      alt: 'Professional beard trim and shaping with detailed grooming'
    },
    {
      url: 'https://horizons-cdn.hostinger.com/62e969a1-839a-40dd-9445-1fb750e5315b/d4a03582d9eb5676069ea8c1aa146de7.png',
      alt: 'Precision scissor cut with natural texture and volume'
    }
  ];

  const services = [
    'Precision Haircuts & Styling',
    'Classic & Modern Fades',
    'Beard Trimming & Shaping',
    'Hot Towel Shaves',
    'Hair Texture & Coloring'
  ];

  return (
    <>
      <Helmet>
        <title>ATA Haircutting - Premium Barbershop Experience</title>
        <meta 
          name="description" 
          content="Experience exceptional grooming at ATA Haircutting. Professional haircuts, fades, beard grooming, and styling services. Book your appointment today." 
        />
      </Helmet>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex flex-col items-center justify-center bg-background px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl"
        >
          <motion.img
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            src="https://horizons-cdn.hostinger.com/62e969a1-839a-40dd-9445-1fb750e5315b/21196f7bb01296d3b6e89ff0b538d98a.png"
            alt="ATA Haircutting Logo"
            className="w-48 h-auto mx-auto mb-12"
          />
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-heading text-6xl sm:text-7xl lg:text-8xl font-bold text-foreground mb-6"
          >
            ATA HAIRCUTTING
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-xl sm:text-2xl lg:text-3xl text-muted-foreground"
          >
            Premium Barbershop Experience
          </motion.p>
        </motion.div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 sm:py-24 lg:py-32 bg-background border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-5xl sm:text-6xl font-bold text-foreground mb-4">
              OUR WORK
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore our portfolio of precision cuts and expert styling
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative aspect-square overflow-hidden border border-border"
              >
                <img
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 sm:py-24 lg:py-32 bg-background border-t border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-5xl sm:text-6xl font-bold text-foreground mb-8">
              OUR SERVICES
            </h2>
            <p className="text-lg sm:text-xl text-foreground leading-relaxed mb-12">
              At ATA Haircutting, we pride ourselves on delivering exceptional grooming experiences that blend traditional barbering craftsmanship with contemporary styling techniques. Our team of skilled barbers is dedicated to providing personalized service, ensuring every client leaves looking and feeling their absolute best.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left max-w-2xl mx-auto">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-center space-x-3"
                >
                  <div className="w-2 h-2 bg-foreground"></div>
                  <span className="text-lg font-medium text-foreground">{service}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Location Section */}
      <LocationSection />

      {/* CTA Section */}
      <section className="py-20 sm:py-24 lg:py-32 bg-background border-t border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-5xl sm:text-6xl font-bold text-foreground mb-6">
              READY FOR A FRESH LOOK?
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
              Book your appointment today and experience the ATA difference. Our expert barbers are ready to deliver the perfect cut tailored to your style.
            </p>
            <Button
              onClick={handleBooking}
              size="lg"
              className="bg-foreground text-background hover:bg-foreground/90 text-lg px-12 py-6 h-auto font-bold"
            >
              BOOK APPOINTMENT
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default HomePage;
