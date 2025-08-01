import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Wifi, Car, Coffee, Dumbbell } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Hotel Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl font-bold mb-4">
              <span className="text-yellow-600">Grand</span> Hotel
            </h3>
            <p className="text-gray-300 mb-4">
              Experience luxury and comfort in the heart of the city. Our award-winning hotel offers world-class amenities and exceptional service.
            </p>
            <div className="flex space-x-4">
              <motion.a
                href="#"
                className="text-gray-400 hover:text-yellow-600 transition-colors"
                whileHover={{ scale: 1.2 }}
              >
                <Facebook size={20} />
              </motion.a>
              <motion.a
                href="#"
                className="text-gray-400 hover:text-yellow-600 transition-colors"
                whileHover={{ scale: 1.2 }}
              >
                <Twitter size={20} />
              </motion.a>
              <motion.a
                href="#"
                className="text-gray-400 hover:text-yellow-600 transition-colors"
                whileHover={{ scale: 1.2 }}
              >
                <Instagram size={20} />
              </motion.a>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin size={16} className="text-yellow-600" />
                <span className="text-gray-300">123 Luxury Avenue, Downtown, NY 10001</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-yellow-600" />
                <span className="text-gray-300">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-yellow-600" />
                <span className="text-gray-300">info@grandhotel.com</span>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              {['Reservations', 'Special Offers', 'Event Planning', 'Business Center', 'Gift Cards', 'Careers'].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="block text-gray-300 hover:text-yellow-600 transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Wifi size={16} className="text-yellow-600" />
                <span className="text-gray-300">Free Wi-Fi</span>
              </div>
              <div className="flex items-center space-x-3">
                <Car size={16} className="text-yellow-600" />
                <span className="text-gray-300">Valet Parking</span>
              </div>
              <div className="flex items-center space-x-3">
                <Coffee size={16} className="text-yellow-600" />
                <span className="text-gray-300">24/7 Room Service</span>
              </div>
              <div className="flex items-center space-x-3">
                <Dumbbell size={16} className="text-yellow-600" />
                <span className="text-gray-300">Fitness Center</span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Grand Hotel. All rights reserved. | Privacy Policy | Terms of Service</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;