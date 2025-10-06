import React from 'react';
import { StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BottomTabNavigationOptions, createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ListaPresupuestos from '../screens/ListaPresupuestos';
import Catalogo from '../screens/Catalogo';
import PresupuestoInsumo from '../screens/Presupuestar';

type TabParamList = {
  NuevoPresupuesto: undefined;
  Listar: undefined;
  Catalogo: undefined;
};

type TabBarIconProps = {
  focused: boolean;
  color: string;
  size: number;
};

const Tab = createBottomTabNavigator<TabParamList>();

const getTabBarIcon = (routeName: keyof TabParamList) => {
  return ({ focused, color, size }: TabBarIconProps) => {
    let iconName: any;

    switch (routeName) {
      case 'NuevoPresupuesto':
        iconName = focused ? 'home' : 'home-outline';
        break;
      case 'Listar':
        iconName = focused ? 'list' : 'list-outline';
        break;
      case 'Catalogo':
        iconName = focused ? 'heart' : 'heart-outline';
        break;
      default:
        iconName = 'alert-circle';
    }

    return <Ionicons name={iconName} size={size} color={color} />;
  };
};

// Función para formatear el título
const formatTitle = (routeName: string): string => {
  switch (routeName) {
    case 'NuevoPresupuesto':
      return 'Nuevo Presupuesto';
    case 'Listar':
      return 'Lista Presupuestos';
    case 'Catalogo':
      return 'Catalogo Insumos';
    default:
      return routeName;
  }
};

export const CustomTabNavigator = () => {
  const insets = useSafeAreaInsets();
  
  const safeAreaBottom = insets.bottom > 0 ? insets.bottom : Platform.select({
    android: 24,
    default: 0,
  });

  const commonScreenOptions = (route: { name: keyof TabParamList }): BottomTabNavigationOptions => ({
    tabBarIcon: getTabBarIcon(route.name),
    tabBarLabelStyle: styles.label,
    headerShown: true,
    headerTitle: formatTitle(route.name), // Usamos la función para formatear el título
    headerTitleStyle: styles.headerTitle,
    headerStyle: styles.header,
  });

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        ...commonScreenOptions(route),
        tabBarActiveTintColor: '#FF6B6B',
        tabBarInactiveTintColor: '#888',
        tabBarStyle: [
          styles.tabBar,
          {
            height: 60 + safeAreaBottom,
          }
        ],
        tabBarHideOnKeyboard: true,
      })}
    >
      <Tab.Screen 
        name="NuevoPresupuesto" 
        component={PresupuestoInsumo} 
        options={{ tabBarLabel: "Nuevo Presupuesto"  }} // Puedes mantener el label corto en el tab
      />
      <Tab.Screen name="Listar" component={ListaPresupuestos} />
      <Tab.Screen name="Catalogo" component={Catalogo} />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#FFF',
    borderTopWidth: 0,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    paddingTop: 10,
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 5,
  },
  header: {
    backgroundColor: '#FFF',
    elevation: 0,
    shadowOpacity: 0,
    borderBottomWidth: 0,
  },
  headerTitle: {
    fontSize: 18,
    color: '#000',
  },
});