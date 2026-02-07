'use client';

import { motion } from 'framer-motion';
import { Building2, Users, Award, TrendingUp } from 'lucide-react';

export default function AboutSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const highlights = [
    {
      icon: Building2,
      title: 'Premium Properties',
      description: 'Curated selection of luxury residential and commercial properties with world-class amenities.',
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Experienced professionals dedicated to finding your perfect property and investment opportunity.',
    },
    {
      icon: Award,
      title: 'Trusted Brand',
      description: 'Industry-leading developer with 2380+ satisfied customers and 50+ prestigious awards.',
    },
    {
      icon: TrendingUp,
      title: 'Smart Investment',
      description: 'Strategic property locations with high appreciation potential and excellent ROI track record.',
    },
  ];

  return (
    <section id="about" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Why Choose Edistone Real Estates?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We're India's trusted real estate partner, delivering excellence in every property and investment journey.
          </p>
        </motion.div>

        {/* Highlights Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {highlights.map((highlight, idx) => {
            const Icon = highlight.icon;
            return (
              <motion.div 
                key={idx}
                variants={itemVariants}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all hover:-translate-y-2 group"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="text-blue-600" size={24} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{highlight.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{highlight.description}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* About Content */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 lg:p-12 shadow-lg"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-gray-900">
                Edistone Real Estates: Building Dreams, Creating Legacies
              </h3>
              <p className="text-gray-600 leading-relaxed">
                As one of India's most trusted real estate developers, Edistone Real Estates specializes in creating premium properties that combine luxury, comfort, and innovation. Our properties are strategically located in Ghaziabad's most sought-after localities, offering excellent connectivity and lifestyle amenities.
              </p>
              <p className="text-gray-600 leading-relaxed">
                With over 2,380 happy customers and 15+ premium projects to our credit, we've consistently delivered excellence in every aspect of real estate development. From modern villas to luxury apartments and commercial spaces, each property is crafted to perfection.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="text-2xl font-bold text-blue-600">15+</div>
                  <div className="text-sm text-gray-600">Premium Projects</div>
                </div>
                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="text-2xl font-bold text-purple-600">Verified</div>
                  <div className="text-sm text-gray-600">RERA Registered</div>
                </div>
              </div>
            </div>

            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="relative h-96 rounded-xl overflow-hidden shadow-xl"
            >
              <div className="w-full h-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 relative">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImEiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCI+PHJlY3Qgd2lkdGg9IjYwIiBoZWlnaHQ9IjYwIiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTAgMzBMMzAgMGw2MCAxMDAiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIgb3BhY2l0eT0iMC4xIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2EpIi8+PC9zdmc+')] opacity-20"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="text-5xl font-bold mb-2">2,380+</div>
                    <div className="text-lg">Happy Homeowners</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
