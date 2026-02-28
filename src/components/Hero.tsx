import React from 'react';
import { motion } from 'motion/react';
import { useApp } from '../AppContext';
import { ArrowRight, Play } from 'lucide-react';

export const Hero: React.FC = () => {
  const { state } = useApp();
  const { config } = state;

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -skew-x-12 transform translate-x-1/4 z-0" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={config.animationsEnabled ? { opacity: 0, x: -50 } : {}}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-bold mb-6"
          >
            Премиальные IT-решения
          </motion.span>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            {config.heroTitle}
          </h1>
          <p className="text-xl text-gray-500 dark:text-gray-400 mb-10 max-w-lg leading-relaxed">
            {config.heroSubtitle}
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-primary text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 hover:scale-105">
              Начать проект <ArrowRight size={20} />
            </button>
            <button className="bg-white dark:bg-gray-800 text-site-text px-8 py-4 rounded-2xl font-bold flex items-center gap-2 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all">
              <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-white">
                <Play size={14} fill="currentColor" />
              </div>
              Смотреть видео
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={config.animationsEnabled ? { opacity: 0, scale: 0.8, rotate: 5 } : {}}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <div className="relative rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src={config.heroImage} 
              alt="Hero" 
              className="w-full h-auto object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>
          
          {/* Floating Card */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -left-6 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 max-w-[200px]"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-xs font-bold uppercase tracking-wider opacity-50">Live Status</span>
            </div>
            <p className="text-sm font-semibold">99.9% Аптайм систем</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
