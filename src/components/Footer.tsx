import React from 'react';
import { useApp } from '../AppContext';
import { Facebook, Twitter, Instagram, Linkedin, Github } from 'lucide-react';

export const Footer: React.FC = () => {
  const { state } = useApp();
  
  return (
    <footer className="py-16 border-t border-gray-100 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">
                {state.config.name[0]}
              </div>
              <span className="text-lg font-bold">{state.config.name}</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Создаем цифровые продукты мирового уровня. Мы помогаем компаниям расти и масштабироваться в эпоху цифровой трансформации.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin, Github].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-500 hover:bg-primary hover:text-white transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6">Компания</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-primary transition-colors">О нас</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Карьера</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Блог</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Пресса</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Услуги</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              {state.services.map(s => (
                <li key={s.id}><a href="#" className="hover:text-primary transition-colors">{s.title}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Подписка</h4>
            <p className="text-sm text-gray-500 mb-4">Получайте последние новости и обновления.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Email" className="bg-gray-100 dark:bg-gray-800 border-none rounded-xl px-4 py-2 text-sm flex-1 outline-none focus:ring-1 focus:ring-primary" />
              <button className="bg-primary text-white px-4 py-2 rounded-xl text-sm font-bold">OK</button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-100 dark:border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400 font-medium uppercase tracking-widest">
          <div>© 2026 {state.config.name}. Все права защищены.</div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-primary transition-colors">Политика конфиденциальности</a>
            <a href="#" className="hover:text-primary transition-colors">Условия использования</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
