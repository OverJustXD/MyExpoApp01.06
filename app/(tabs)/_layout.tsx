import { Tabs } from "expo-router";
import { useAppTheme } from "../_layout";

export default function TabsLayout() {
  const { themeStyles, isDark } = useAppTheme();

  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: themeStyles.card },
        headerTintColor: themeStyles.text,
        tabBarStyle: { 
          backgroundColor: themeStyles.card, 
          borderTopColor: themeStyles.border 
        },
        tabBarActiveTintColor: themeStyles.accent || "#4a90e2",
        tabBarInactiveTintColor: isDark ? "#aaa" : "#666",
      }}
    >
      <Tabs.Screen 
        name="index" 
        options={{ title: "Лічильник", tabBarLabel: "Лічильник" }} 
      />
      <Tabs.Screen 
        name="todo" 
        options={{ title: "Справи", tabBarLabel: "Справи" }} 
      />
      <Tabs.Screen 
        name="timer" 
        options={{ title: "Таймер", tabBarLabel: "Таймер" }} 
      />
    </Tabs>
  );
}