'use client';

import { motion } from 'framer-motion';
import { Facebook, Twitter, Mail, Phone, MapPin, ChevronRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    'Quick Links': ['Home', 'Projects', 'About Us', 'Contact'],
    'Properties': ['Luxury Villas', 'Apartments', 'Commercial Spaces', 'Browse All'],
    'Company': ['About Edistone', 'Careers', 'Blog', 'News'],
    'Legal': ['Privacy Policy', 'Terms & Conditions', 'RERA Info', 'Disclaimer'],
  };

  return (
    <footer className="bg-gray-900 text-white pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-16">
          {/* Brand */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">E</span>
              </div>
              <div>
                <div className="text-xl font-bold">Edistone</div>
                <div className="text-xs text-gray-400">Real Estates</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              Building dreams and creating legacies through premium real estate solutions.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Mail].map((Icon, idx) => (
                <motion.button
                  key={idx}
                  whileHover={{ scale: 1.2 }}
                  className="w-10 h-10 rounded-full bg-gray-800 hover:bg-blue-600 transition-colors flex items-center justify-center"
                >
                  <Icon size={20} />
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links], colIdx) => (
            <motion.div 
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: colIdx * 0.1 }}
            >
              <h4 className="font-bold text-white mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map((link, idx) => (
                  <motion.li 
                    key={idx}
                    whileHover={{ x: 5 }}
                    className="text-gray-400 hover:text-white transition-colors cursor-pointer flex items-center gap-2"
                  >
                    <ChevronRight size={16} className="opacity-0 group-hover:opacity-100" />
                    {link}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Contact Info */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-xl p-8 mb-12 border border-blue-800/30"
        >
          <h3 className="text-xl font-bold mb-6">Get In Touch</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex gap-4">
              <Phone className="text-blue-400 flex-shrink-0" size={24} />
              <div>
                <p className="text-gray-400 text-sm mb-1">Call Us</p>
                <p className="font-semibold">+91 9220034414</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Mail className="text-blue-400 flex-shrink-0" size={24} />
              <div>
                <p className="text-gray-400 text-sm mb-1">Email</p>
                <p className="font-semibold">Sales@edistonerealestates.com</p>
              </div>
            </div>
            <div className="flex gap-4">
              <MapPin className="text-blue-400 flex-shrink-0" size={24} />
              <div>
                <p className="text-gray-400 text-sm mb-1">Location</p>
                <p className="font-semibold">Ghaziabad, UP</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="border-t border-gray-800 pt-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <p className="text-gray-400 text-center md:text-left text-sm">
              © {currentYear} Edistone Real Estates Private Limited. All rights reserved.
            </p>
            <p className="text-gray-400 text-center text-sm">
              RERA Registered | ISO Certified | Green Building Certified
            </p>
            <p className="text-gray-400 text-center md:text-right text-sm">
              Building Premium Properties Since 2000
            </p>
          </div>
        </motion.div>

        {/* Scroll to Top */}
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          whileHover={{ scale: 1.1 }}
          className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow"
        >
          <ChevronRight className="rotate-[-90deg]" size={20} />
        </motion.button>
      </div>
    </footer>
  );
}
