import React, { createContext, useContext, useState, useEffect } from "react";
import { Stack } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { StatusBar } from "expo-status-bar";

interface ThemeStyles {
  bg: string;
  text: string;
  card: string;
  border: string;
  accent: string;
}

interface ThemeContextType {
  isDark: boolean;
  toggleTheme: () => void;
  themeStyles: ThemeStyles;
}

const ThemeContext = createContext<ThemeContextType>({
  isDark: false,
  toggleTheme: () => {},
  themeStyles: { 
    bg: "#f8f9fa", 
    text: "#212529", 
    card: "#fff", 
    border: "#ccc", 
    accent: "#4a90e2" 
  }
});

export const useAppTheme = () => useContext(ThemeContext);

export default function RootLayout() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    async function loadTheme() {
      const savedTheme = await AsyncStorage.getItem("@app_theme");
      if (savedTheme) {
        setIsDark(savedTheme === "dark");
      }
    }
    loadTheme();
  }, []);

  const toggleTheme = async () => {
    const nextTheme = !isDark;
    setIsDark(nextTheme);
    await AsyncStorage.setItem("@app_theme", nextTheme ? "dark" : "light");
  };

  const themeStyles: ThemeStyles = {
    bg: isDark ? "#121212" : "#f8f9fa",
    text: isDark ? "#ffffff" : "#212529",
    card: isDark ? "#1e1e1e" : "#ffffff",
    border: isDark ? "#333333" : "#e0e0e0",
    accent: "#4a90e2"
  };

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme, themeStyles }}>
      <StatusBar style={isDark ? "light" : "dark"} />
      <Stack screenOptions={{ headerShown: false }} />
    </ThemeContext.Provider>
  );
}