'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Users, Award, Home } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function StatsSection() {
  const [statsVisible, setStatsVisible] = useState(false);

  const stats = [
    {
      icon: Users,
      value: '2,380+',
      label: 'Happy Customers',
      color: 'text-blue-600',
    },
    {
      icon: Home,
      value: '15+',
      label: 'Premium Projects',
      color: 'text-purple-600',
    },
    {
      icon: Award,
      value: '50+',
      label: 'Awards Won',
      color: 'text-pink-600',
    },
    {
      icon: TrendingUp,
      value: '25+',
      label: 'Years Experience',
      color: 'text-green-600',
    },
  ];

  const Counter = ({ from = 0, to = 100, duration = 2 }) => {
    const [count, setCount] = useState(from);

    useEffect(() => {
      if (!statsVisible) return;

      let startTime: number;
      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime;
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / (duration * 1000), 1);
        setCount(Math.floor(from + (to - from) * progress));
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      requestAnimationFrame(animate);
    }, [statsVisible]);

    return <>{count}</>;
  };

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onViewportEnter={() => setStatsVisible(true)}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            By The Numbers
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Our achievements speak to our commitment to excellence and customer satisfaction.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            const numericValue = parseInt(stat.value.replace(/\D/g, ''));
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center"
              >
                <motion.div 
                  className={`inline-flex w-16 h-16 rounded-full items-center justify-center bg-gradient-to-br from-blue-100 to-purple-100 mb-4 ${stat.color}`}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                >
                  <Icon size={32} />
                </motion.div>
                
                <motion.div 
                  className={`text-4xl lg:text-5xl font-bold mb-2 ${stat.color}`}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                >
                  <Counter to={numericValue} duration={2} />+
                </motion.div>
                
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Testimonials Section */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 lg:p-12"
        >
          <h3 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            What Our Customers Say
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: 'Rohan Shukla',
                message: 'Buying our first home felt so easy with Edistone Real Estates. The team guided us through every step and helped us find the perfect 3BHK within our budget. Truly a dream come true!',
                rating: 5,
              },
              {
                name: 'Abhilash Agnihotri',
                message: 'Professional service from start to finish. The properties are excellent, and the after-sales support is exceptional. Highly recommended for anyone looking to invest in real estate.',
                rating: 5,
              },
              {
                name: 'Priya Sharma',
                message: 'Edistone made the entire process transparent and stress-free. Their team is knowledgeable and always ready to help. Best decision to invest with them!',
                rating: 5,
              },
            ].map((testimonial, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400">⭐</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-4 leading-relaxed italic">"{testimonial.message}"</p>
                <p className="font-semibold text-gray-900">— {testimonial.name}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
