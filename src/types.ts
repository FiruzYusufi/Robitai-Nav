export enum ThemeMode {
  LIGHT = 'light',
  DARK = 'dark'
}

export interface ColorPalette {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
}

export interface SiteConfig {
  name: string;
  logo: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  aboutTitle: string;
  aboutText: string;
  aboutImage: string;
  themeMode: ThemeMode;
  palette: ColorPalette;
  animationsEnabled: boolean;
  jivoEnabled: boolean;
  jivoWidgetId: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface AppState {
  config: SiteConfig;
  services: Service[];
}
