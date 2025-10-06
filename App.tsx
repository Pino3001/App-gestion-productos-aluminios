import { NavigationContainer } from "@react-navigation/native";
import { CustomTabNavigator } from "./src/tab/CustomTabs";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { PaperProvider } from "react-native-paper";
import { BDProvider } from "./src/utils/context/DBcontext";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { ThemeProvider } from "./src/utils/context/ThemeContext";
import AppLock from "./src/utils/_firebase/AppLock";

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ThemeProvider>
          <NavigationContainer>
            <AppLock>
              <BDProvider>
                <CustomTabNavigator />
              </BDProvider>
            </AppLock>
          </NavigationContainer>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
