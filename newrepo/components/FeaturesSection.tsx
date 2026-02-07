'use client';

import { motion } from 'framer-motion';
import { Check, Home, Key, Shield, Zap } from 'lucide-react';

export default function FeaturesSection() {
  const features = [
    {
      icon: Home,
      title: 'Modern Designs',
      description: 'Innovative architectural designs combining luxury and functionality for contemporary living.',
    },
    {
      icon: Shield,
      title: '24/7 Security',
      description: 'Advanced security systems with CCTV monitoring and round-the-clock vigilance for peace of mind.',
    },
    {
      icon: Zap,
      title: 'Smart Amenities',
      description: 'IoT-enabled smart homes with automation for lighting, temperature, and security management.',
    },
    {
      icon: Key,
      title: 'Prime Locations',
      description: 'Strategically positioned properties near schools, hospitals, markets, and transport hubs.',
    },
  ];

  const certifications = [
    'RERA Registered',
    'ISO Certified',
    'Green Building',
    'Energy Efficient',
  ];

  return (
    <section id="features" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Premium Features & Amenities
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Every property is designed with careful attention to detail, ensuring excellence in every aspect.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16"
        >
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-all hover:-translate-y-2"
              >
                <div className="flex gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="text-blue-600" size={28} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Certifications */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 lg:p-12 text-white"
        >
          <h3 className="text-2xl font-bold mb-8">Industry Standards & Certifications</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {certifications.map((cert, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Check size={20} className="text-white" />
                </div>
                <span className="font-semibold">{cert}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* USPs */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 bg-white rounded-2xl p-8 lg:p-12 shadow-lg"
        >
          <h3 className="text-3xl font-bold text-gray-900 mb-8">Why Real Estate Experts Choose Edistone</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              'Verified legal compliance and transparent documentation',
              'Competitive pricing with flexible payment plans',
              'Expert team with 10+ years in real estate industry',
              'Excellent resale value and investment returns',
              'Premium locations with high growth potential',
              'Post-purchase customer support and maintenance',
            ].map((usp, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="flex gap-4 items-start"
              >
                <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Check size={16} className="text-white" />
                </div>
                <p className="text-gray-700">{usp}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
