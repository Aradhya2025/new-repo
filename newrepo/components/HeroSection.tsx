'use client';

import { motion } from 'framer-motion';
import { ChevronRight, ArrowRight } from 'lucide-react';

export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute -bottom-8 right-10 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          {/* Left Content */}
          <motion.div variants={itemVariants} className="space-y-6">
            <motion.div 
              variants={itemVariants}
              className="inline-block bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold"
            >
              ✨ Welcome to Premium Real Estate
            </motion.div>

            <motion.h1 
              variants={itemVariants}
              className="text-5xl lg:text-6xl font-bold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600"
            >
              Build Your Dream Home Today
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="text-xl text-gray-600 leading-relaxed"
            >
              Discover luxury residential and commercial properties designed for modern living. Edistone Real Estates offers premium properties with world-class amenities, strategic locations, and investment-worthy opportunities in Ghaziabad's finest localities.
            </motion.p>

            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-xl transition-all hover:scale-105">
                Explore Properties
                <ArrowRight size={20} />
              </button>
              <button className="flex items-center justify-center gap-2 border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-all">
                Schedule Visit
                <ChevronRight size={20} />
              </button>
            </motion.div>

            {/* Quick Stats */}
            <motion.div 
              variants={itemVariants}
              className="flex gap-8 pt-4"
            >
              <div>
                <div className="text-3xl font-bold text-blue-600">2380+</div>
                <div className="text-gray-600">Happy Customers</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-600">15+</div>
                <div className="text-gray-600">Premium Projects</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-pink-600">50+</div>
                <div className="text-gray-600">Awards Won</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right - Hero Image */}
          <motion.div 
            variants={itemVariants}
            className="relative h-full min-h-96"
          >
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl"
            >
              {/* Premium Placeholder with Gradient */}
              <div className="w-full h-full bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 relative">
                {/* Overlay Pattern */}
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImEiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCI+PHJlY3Qgd2lkdGg9IjYwIiBoZWlnaHQ9IjYwIiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTAgMzBMMzAgMGw2MCAxMDAiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIgb3BhY2l0eT0iMC4xIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2EpIi8+PC9zdmc+')] opacity-10"></div>
                
                {/* Content Over Image */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                    className="w-40 h-40 border-4 border-white border-t-transparent rounded-full mb-4 opacity-50"
                  ></motion.div>
                  <h3 className="text-2xl font-bold mb-2">Premium Properties</h3>
                  <p className="text-white/80">Ultra HD showcase available</p>
                </div>
              </div>
            </motion.div>

            {/* Floating Badge */}
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -bottom-6 -right-6 bg-white rounded-lg shadow-xl p-4 max-w-xs z-20"
            >
              <div className="font-semibold text-gray-900">Award-Winning Developer</div>
              <div className="text-sm text-gray-600">Trusted by 2380+ customers</div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  );
}
