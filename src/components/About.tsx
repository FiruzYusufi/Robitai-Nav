import React from 'react';
import { motion } from 'motion/react';
import { useApp } from '../AppContext';
import { CheckCircle2 } from 'lucide-react';

export const About: React.FC = () => {
  const { state } = useApp();
  const { config } = state;

  const stats = [
    { label: 'Лет опыта', value: '12+' },
    { label: 'Проектов', value: '500+' },
    { label: 'Клиентов', value: '200+' },
    { label: 'Сотрудников', value: '50+' },
  ];

  return (
    <section id="about" className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={config.animationsEnabled ? { opacity: 0, x: -50 } : {}}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src={config.aboutImage} 
                alt="About Us" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-secondary/20 rounded-full blur-3xl z-0" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl z-0" />
          </motion.div>

          <motion.div
            initial={config.animationsEnabled ? { opacity: 0, x: 50 } : {}}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">О нас</span>
            <h2 className="text-4xl font-bold mb-6">{config.aboutTitle}</h2>
            <p className="text-lg text-gray-500 dark:text-gray-400 mb-8 leading-relaxed">
              {config.aboutText}
            </p>

            <div className="grid grid-cols-2 gap-6 mb-10">
              {['Инновационный подход', 'Команда экспертов', 'Гарантия качества', 'Поддержка 24/7'].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="text-secondary" size={20} />
                  <span className="font-semibold">{item}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 p-8 bg-gray-50 dark:bg-gray-800 rounded-3xl">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl font-bold text-primary mb-1">{stat.value}</div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider font-bold">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
