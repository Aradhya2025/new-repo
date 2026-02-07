'use client';

import { motion } from 'framer-motion';
import { MapPin, ArrowRight } from 'lucide-react';

export default function ProjectsSection() {
  const projects = [
    {
      id: 1,
      name: 'SKA DIVINE',
      type: 'Luxury Villas',
      location: 'Ghaziabad',
      description: 'Premium luxury villas with private gardens and modern interiors',
      features: ['Private Garden', 'Smart Home', 'Security Gate'],
      image: 'from-indigo-400 to-blue-400',
    },
    {
      id: 2,
      name: 'ETERNIA',
      type: 'Modern Apartments',
      location: 'Ghaziabad',
      description: 'Spacious apartments designed for comfortable modern urban living',
      features: ['Pool', 'Gym', 'Kids Play Area'],
      image: 'from-purple-400 to-pink-400',
    },
    {
      id: 3,
      name: 'SOLITAIRIAN CITY',
      type: 'Residential Community',
      location: 'Ghaziabad',
      description: 'Integrated residential complex with premium amenities and infrastructure',
      features: ['Community Hall', 'Park', 'Shopping'],
      image: 'from-pink-400 to-rose-400',
    },
    {
      id: 4,
      name: 'IRISH TREHAN BROADWAY',
      type: 'Commercial & Retail',
      location: 'Ghaziabad',
      description: 'Strategic commercial spaces designed to boost business visibility',
      features: ['Prime Location', 'High Foot Traffic', 'Modern Design'],
      image: 'from-cyan-400 to-blue-400',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="projects" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Featured Properties
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our exclusive residential and commercial projects designed for modern living with world-class amenities.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {projects.map((project) => (
            <motion.div 
              key={project.id}
              variants={itemVariants}
              className="group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              {/* Image */}
              <div className={`relative h-64 bg-gradient-to-br ${project.image} overflow-hidden`}>
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImEiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCI+PHJlY3Qgd2lkdGg9IjYwIiBoZWlnaHQ9IjYwIiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTAgMzBMMzAgMGw2MCAxMDAiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIgb3BhY2l0eT0iMC4xIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2EpIi8+PC9zdmc+')] opacity-10"></div>
                <motion.div 
                  className="absolute inset-0 flex items-center justify-center"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                >
                  <div className="w-32 h-32 border-2 border-white/30 rounded-full"></div>
                </motion.div>
              </div>

              {/* Content */}
              <div className="bg-white p-6 space-y-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {project.name}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                    <MapPin size={16} />
                    <span>{project.location}</span>
                  </div>
                </div>

                <p className="text-sm text-gray-600">{project.description}</p>

                {/* Features */}
                <div className="flex flex-wrap gap-2">
                  {project.features.map((feature, idx) => (
                    <span key={idx} className="bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">
                      {feature}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <motion.button 
                  whileHover={{ gap: 8 }}
                  className="w-full mt-4 flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
                >
                  Explore Details
                  <ArrowRight size={18} />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <button className="inline-flex items-center gap-2 bg-white border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-all">
            View All Projects
            <ArrowRight size={20} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
