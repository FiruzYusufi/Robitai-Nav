import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../AppContext';
import { LogIn, X, Settings, Plus, Trash2, Save, LogOut, Palette, Image as ImageIcon, Type, Activity, MessageSquare } from 'lucide-react';
import { Service } from '../types';

export const AdminPanel: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { state, updateConfig, updateServices } = useApp();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<'general' | 'services' | 'theme' | 'integrations'>('general');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin') {
      setIsLoggedIn(true);
    } else {
      alert('Неверный пароль (подсказка: admin)');
    }
  };

  const handleServiceUpdate = (id: string, field: keyof Service, value: string) => {
    const newServices = state.services.map(s => s.id === id ? { ...s, [field]: value } : s);
    updateServices(newServices);
  };

  const addService = () => {
    const newService: Service = {
      id: Date.now().toString(),
      title: 'Новая услуга',
      description: 'Описание услуги',
      icon: 'Star',
    };
    updateServices([...state.services, newService]);
  };

  const removeService = (id: string) => {
    updateServices(state.services.filter(s => s.id !== id));
  };

  if (!isLoggedIn) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-2xl w-full max-w-md relative"
        >
          <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 dark:hover:text-white">
            <X size={24} />
          </button>
          <div className="flex flex-col items-center mb-6">
            <div className="bg-primary/10 p-4 rounded-full mb-4">
              <LogIn className="text-primary" size={32} />
            </div>
            <h2 className="text-2xl font-bold">Вход в админ-панель</h2>
            <p className="text-gray-500 text-sm">Введите пароль для управления сайтом</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <input 
              type="password" 
              placeholder="Пароль" 
              className="admin-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoFocus
            />
            <button type="submit" className="w-full bg-primary text-white py-3 rounded-xl font-semibold hover:bg-primary/90 transition-colors">
              Войти
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-4xl h-[80vh] flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Settings className="text-primary" />
            <h2 className="text-xl font-bold">Панель управления</h2>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => setIsLoggedIn(false)} className="text-gray-500 hover:text-red-500 transition-colors flex items-center gap-2">
              <LogOut size={18} /> Выйти
            </button>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700 dark:hover:text-white">
              <X size={24} />
            </button>
          </div>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar */}
          <div className="w-64 border-r border-gray-200 dark:border-gray-800 p-4 space-y-2">
            <button 
              onClick={() => setActiveTab('general')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'general' ? 'bg-primary text-white' : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`}
            >
              <Type size={18} /> Общее
            </button>
            <button 
              onClick={() => setActiveTab('services')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'services' ? 'bg-primary text-white' : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`}
            >
              <Activity size={18} /> Услуги
            </button>
            <button 
              onClick={() => setActiveTab('theme')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'theme' ? 'bg-primary text-white' : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`}
            >
              <Palette size={18} /> Тема и Цвета
            </button>
            <button 
              onClick={() => setActiveTab('integrations')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'integrations' ? 'bg-primary text-white' : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`}
            >
              <MessageSquare size={18} /> Интеграции
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-8">
            {activeTab === 'general' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold mb-4">Основные настройки</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium opacity-70">Название сайта</label>
                    <input 
                      className="admin-input" 
                      value={state.config.name} 
                      onChange={(e) => updateConfig({ name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium opacity-70">Заголовок Hero</label>
                    <input 
                      className="admin-input" 
                      value={state.config.heroTitle} 
                      onChange={(e) => updateConfig({ heroTitle: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium opacity-70">Подзаголовок Hero</label>
                    <textarea 
                      className="admin-input h-24" 
                      value={state.config.heroSubtitle} 
                      onChange={(e) => updateConfig({ heroSubtitle: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium opacity-70">Изображение Hero (URL)</label>
                    <input 
                      className="admin-input" 
                      value={state.config.heroImage} 
                      onChange={(e) => updateConfig({ heroImage: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium opacity-70">Анимации включены</label>
                    <div className="flex items-center gap-2">
                      <input 
                        type="checkbox" 
                        checked={state.config.animationsEnabled} 
                        onChange={(e) => updateConfig({ animationsEnabled: e.target.checked })}
                        className="w-5 h-5 accent-primary"
                      />
                      <span>Включить плавные переходы</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'services' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold">Управление услугами</h3>
                  <button 
                    onClick={addService}
                    className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    <Plus size={18} /> Добавить
                  </button>
                </div>
                <div className="space-y-4">
                  {state.services.map((service) => (
                    <div key={service.id} className="p-4 border border-gray-200 dark:border-gray-800 rounded-xl space-y-3 bg-gray-50 dark:bg-gray-800/50">
                      <div className="flex justify-between gap-4">
                        <input 
                          className="admin-input font-bold" 
                          value={service.title} 
                          onChange={(e) => handleServiceUpdate(service.id, 'title', e.target.value)}
                        />
                        <button 
                          onClick={() => removeService(service.id)}
                          className="text-red-500 hover:bg-red-500/10 p-2 rounded-lg transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                      <textarea 
                        className="admin-input text-sm h-20" 
                        value={service.description} 
                        onChange={(e) => handleServiceUpdate(service.id, 'description', e.target.value)}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'theme' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold mb-4">Цветовая палитра</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {Object.entries(state.config.palette).map(([key, value]) => (
                    <div key={key} className="space-y-2">
                      <label className="text-sm font-medium opacity-70 capitalize">
                        {key === 'primary' ? 'Основной' : key === 'secondary' ? 'Вторичный' : key === 'accent' ? 'Акцент' : key === 'background' ? 'Фон' : 'Текст'}
                      </label>
                      <div className="flex gap-3">
                        <input 
                          type="color" 
                          className="h-10 w-20 rounded cursor-pointer" 
                          value={value} 
                          onChange={(e) => updateConfig({ palette: { ...state.config.palette, [key]: e.target.value } })}
                        />
                        <input 
                          className="admin-input flex-1" 
                          value={value} 
                          onChange={(e) => updateConfig({ palette: { ...state.config.palette, [key]: e.target.value } })}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {activeTab === 'integrations' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold mb-4">Внешние сервисы</h3>
                <div className="p-6 border border-gray-200 dark:border-gray-800 rounded-2xl bg-gray-50 dark:bg-gray-800/50 space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-[#31b545] rounded-xl flex items-center justify-center text-white">
                        <MessageSquare size={24} />
                      </div>
                      <div>
                        <h4 className="font-bold">Jivo (Живой сайт)</h4>
                        <p className="text-sm text-gray-500">Онлайн-консультант для сайта</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <input 
                        type="checkbox" 
                        checked={state.config.jivoEnabled} 
                        onChange={(e) => updateConfig({ jivoEnabled: e.target.checked })}
                        className="w-6 h-6 accent-[#31b545]"
                      />
                      <span className="text-sm font-medium">{state.config.jivoEnabled ? 'Включен' : 'Выключен'}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium opacity-70">ID Виджета Jivo</label>
                    <input 
                      className="admin-input" 
                      placeholder="Например: xY1zA2bC3d"
                      value={state.config.jivoWidgetId} 
                      onChange={(e) => updateConfig({ jivoWidgetId: e.target.value })}
                    />
                    <p className="text-xs text-gray-400">
                      Вы можете найти этот ID в коде вставки Jivo: code.jivo.ru/widget/<b>ВАШ_ID</b>
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 dark:border-gray-800 flex justify-end">
          <button 
            onClick={onClose}
            className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
          >
            Сохранить и закрыть
          </button>
        </div>
      </motion.div>
    </div>
  );
};
