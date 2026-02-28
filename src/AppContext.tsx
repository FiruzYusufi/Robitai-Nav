import React, { createContext, useContext, useState, useEffect } from 'react';
import { AppState, ThemeMode, ColorPalette } from './types';
import { initialData } from './data/mockData';

interface AppContextType {
  state: AppState;
  updateConfig: (config: Partial<AppState['config']>) => void;
  updateServices: (services: AppState['services']) => void;
  toggleTheme: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem('site_state');
    return saved ? JSON.parse(saved) : initialData;
  });

  useEffect(() => {
    localStorage.setItem('site_state', JSON.stringify(state));
    
    // Apply colors to CSS variables
    const root = document.documentElement;
    const { palette, themeMode } = state.config;
    
    root.style.setProperty('--primary-color', palette.primary);
    root.style.setProperty('--secondary-color', palette.secondary);
    root.style.setProperty('--accent-color', palette.accent);
    
    if (themeMode === ThemeMode.DARK) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    // Jivo integration
    const jivoScriptId = 'jivo-script';
    const existingScript = document.getElementById(jivoScriptId);
    
    if (state.config.jivoEnabled && state.config.jivoWidgetId) {
      if (!existingScript) {
        const script = document.createElement('script');
        script.id = jivoScriptId;
        script.src = `//code.jivo.ru/widget/${state.config.jivoWidgetId}`;
        script.async = true;
        document.body.appendChild(script);
      } else if (existingScript.getAttribute('src') !== `//code.jivo.ru/widget/${state.config.jivoWidgetId}`) {
        // Update script if ID changed
        existingScript.remove();
        const script = document.createElement('script');
        script.id = jivoScriptId;
        script.src = `//code.jivo.ru/widget/${state.config.jivoWidgetId}`;
        script.async = true;
        document.body.appendChild(script);
      }
    } else if (existingScript) {
      existingScript.remove();
      // Jivo often leaves some elements in the DOM, but removing the script is the primary way to stop it loading
      // Some widgets might need a page refresh to fully disappear if they've already initialized
    }
  }, [state]);

  const updateConfig = (newConfig: Partial<AppState['config']>) => {
    setState(prev => ({
      ...prev,
      config: { ...prev.config, ...newConfig }
    }));
  };

  const updateServices = (newServices: AppState['services']) => {
    setState(prev => ({
      ...prev,
      services: newServices
    }));
  };

  const toggleTheme = () => {
    const newMode = state.config.themeMode === ThemeMode.LIGHT ? ThemeMode.DARK : ThemeMode.LIGHT;
    updateConfig({ themeMode: newMode });
  };

  return (
    <AppContext.Provider value={{ state, updateConfig, updateServices, toggleTheme }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
