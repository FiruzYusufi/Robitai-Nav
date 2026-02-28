import { AppState, ThemeMode } from '../types';

export const initialData: AppState = {
  config: {
    name: 'ТехноСфера',
    logo: 'https://ais-pre-oqbe5hnyjkjc7p4zqd3pck-345530487469.asia-east1.run.app/logo.png', // Placeholder or actual logo
    heroTitle: 'Инновации для вашего бизнеса',
    heroSubtitle: 'Мы создаем цифровое будущее сегодня. Премиальные решения для масштабируемого роста.',
    heroImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    aboutTitle: 'О нашей компании',
    aboutText: 'Мы — команда экспертов, стремящихся к совершенству в каждой детали. Наш опыт позволяет нам решать самые сложные задачи и предлагать уникальные решения, которые выделяют наших клиентов на рынке.',
    aboutImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    themeMode: ThemeMode.LIGHT,
    palette: {
      primary: '#2563eb', // Синий
      secondary: '#f97316', // Оранжевый
      accent: '#3b82f6',
      background: '#ffffff',
      text: '#1f2937',
    },
    animationsEnabled: true,
    jivoEnabled: false,
    jivoWidgetId: '',
  },
  services: [
    {
      id: '1',
      title: 'Веб-разработка',
      description: 'Создание высокопроизводительных веб-приложений на базе современных технологий.',
      icon: 'Globe',
    },
    {
      id: '2',
      title: 'Дизайн интерфейсов',
      description: 'Проектирование интуитивно понятных и эстетичных UX/UI решений.',
      icon: 'Palette',
    },
    {
      id: '3',
      title: 'IT-Консалтинг',
      description: 'Стратегическое планирование и оптимизация ваших бизнес-процессов.',
      icon: 'BarChart',
    },
  ],
};
