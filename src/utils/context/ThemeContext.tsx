import React from 'react';
import { MD3LightTheme, PaperProvider } from 'react-native-paper';

// Tema mínimo personalizable - EDITA SOLO LOS COLORES
const AppTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    // Personaliza estos colores básicos:
    primary: 'tomato',
    background: "#f5f5f5"

  },
};

// Proveedor simplificado
export const ThemeProvider = ({ children }: { children: React.ReactNode }) => (
  <PaperProvider theme={AppTheme}>
    {children}
  </PaperProvider>
);

// Hook para acceder al tema
export const useAppTheme = () => AppTheme;