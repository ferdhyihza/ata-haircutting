import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock } from 'lucide-react';

const LocationSection = () => {
  return (
    <section id="location" className="py-20 sm:py-24 lg:py-32 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-5xl sm:text-6xl font-bold text-foreground mb-4">
            LOCATION
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Visit our barbershop for the ultimate grooming experience
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Info Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="flex items-start space-x-4">
              <MapPin className="w-6 h-6 mt-1 text-foreground" />
              <div>
                <h3 className="font-heading text-2xl font-bold text-foreground mb-2">Address</h3>
                <p className="text-lg text-muted-foreground">
                    Jl. Pinang Tengah, Dandong, <br/>
                    Kec. Srengat, Kabupaten Blitar, <br/>
                    Jawa Timur 66152
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <Phone className="w-6 h-6 mt-1 text-foreground" />
              <div>
                <h3 className="font-heading text-2xl font-bold text-foreground mb-2">Contact</h3>
                <p className="text-lg text-muted-foreground">
                  +62812 3456 7890<br />
                  info@atahaircutting.com
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <Clock className="w-6 h-6 mt-1 text-foreground" />
              <div>
                <h3 className="font-heading text-2xl font-bold text-foreground mb-2">Operating Hours</h3>
                <ul className="text-lg text-muted-foreground space-y-1">
                  <li className="flex justify-between w-64">
                    <span>Everyday:</span>
                    <span>2:00 PM - 9:15 PM</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Map Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="w-full h-[400px] lg:h-[500px] border border-border p-2 bg-white"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3950.298969980896!2d112.07270701013967!3d-8.070958180630386!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e78efcccbaaa645%3A0x3286637c3f0fbe7c!2sATA%20HAIRCUTTING!5e0!3m2!1sid!2sid!4v1773281330379!5m2!1sid!2sid$0"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="ATA Haircutting Location"
              className="grayscale contrast-125"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;