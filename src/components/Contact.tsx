import React from 'react';
import { motion } from 'motion/react';
import { useApp } from '../AppContext';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export const Contact: React.FC = () => {
  const { state } = useApp();
  const { config } = state;

  return (
    <section id="contact" className="py-24 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-white dark:bg-gray-800 rounded-[3rem] shadow-xl overflow-hidden border border-gray-100 dark:border-gray-700">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Info Side */}
            <div className="bg-primary p-12 lg:p-16 text-white relative overflow-hidden">
              <div className="relative z-10">
                <h2 className="text-4xl font-bold mb-8">Свяжитесь с нами</h2>
                <p className="text-primary-foreground/80 mb-12 text-lg">
                  Готовы обсудить ваш следующий проект? Оставьте заявку, и наш менеджер свяжется с вами в течение 30 минут.
                </p>

                <div className="space-y-8">
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                      <Phone size={24} />
                    </div>
                    <div>
                      <div className="text-sm opacity-60">Телефон</div>
                      <div className="text-xl font-bold">+7 (495) 123-45-67</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                      <Mail size={24} />
                    </div>
                    <div>
                      <div className="text-sm opacity-60">Email</div>
                      <div className="text-xl font-bold">hello@technosphere.ru</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <div className="text-sm opacity-60">Адрес</div>
                      <div className="text-xl font-bold">г. Москва, ул. Инноваций, 42</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative circles */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
            </div>

            {/* Form Side */}
            <div className="p-12 lg:p-16">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold opacity-60">Ваше имя</label>
                    <input type="text" className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-2xl p-4 focus:ring-2 focus:ring-primary outline-none" placeholder="Иван Иванов" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold opacity-60">Email</label>
                    <input type="email" className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-2xl p-4 focus:ring-2 focus:ring-primary outline-none" placeholder="ivan@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold opacity-60">Тема</label>
                  <select className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-2xl p-4 focus:ring-2 focus:ring-primary outline-none appearance-none">
                    <option>Веб-разработка</option>
                    <option>Дизайн</option>
                    <option>Консалтинг</option>
                    <option>Другое</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold opacity-60">Сообщение</label>
                  <textarea className="w-full bg-gray-50 dark:bg-gray-900 border-none rounded-2xl p-4 h-32 focus:ring-2 focus:ring-primary outline-none resize-none" placeholder="Расскажите о вашем проекте..."></textarea>
                </div>
                <button className="w-full bg-secondary text-white py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-secondary/90 transition-all shadow-xl shadow-secondary/20 hover:scale-[1.02]">
                  Отправить заявку <Send size={20} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
