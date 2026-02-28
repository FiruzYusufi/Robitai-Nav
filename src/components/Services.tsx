import React from 'react';
import { motion } from 'motion/react';
import { useApp } from '../AppContext';
import * as Icons from 'lucide-react';

export const Services: React.FC = () => {
  const { state } = useApp();
  const { services, config } = state;

  return (
    <section id="services" className="py-24 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={config.animationsEnabled ? { opacity: 0, y: 20 } : {}}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-4"
          >
            Наши Услуги
          </motion.h2>
          <div className="w-20 h-1.5 bg-primary mx-auto rounded-full mb-6" />
          <p className="text-gray-500 max-w-2xl mx-auto">
            Мы предлагаем широкий спектр услуг для цифровой трансформации вашего бизнеса, используя передовые технологии и лучшие практики.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            // @ts-ignore - Dynamic icon loading
            const IconComponent = Icons[service.icon] || Icons.HelpCircle;
            
            return (
              <motion.div
                key={service.id}
                initial={config.animationsEnabled ? { opacity: 0, y: 30 } : {}}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-gray-100 dark:border-gray-700 group"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  <IconComponent size={28} />
                </div>
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
                  {service.description}
                </p>
                <button className="mt-6 text-primary font-bold flex items-center gap-2 hover:gap-3 transition-all">
                  Подробнее <Icons.ChevronRight size={18} />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
