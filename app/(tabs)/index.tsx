import React, { useState, useEffect } from "react";
import { View, Text, Pressable, StyleSheet, Switch } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useAppTheme } from "../_layout";

export default function CounterScreen() {
  const { themeStyles, isDark, toggleTheme } = useAppTheme();
  const [count, setCount] = useState<number>(0);
  const [autoIncrement, setAutoIncrement] = useState<boolean>(false);

  useEffect(() => {
    async function loadCount() {
      const savedCount = await AsyncStorage.getItem("@counter_val");
      if (savedCount !== null) setCount(Number(savedCount));
    }
    loadCount();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem("@counter_val", count.toString());
  }, [count]);

useEffect(() => {
    let interval: any; 
    if (autoIncrement) {
      interval = setInterval(() => {
        setCount((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [autoIncrement]);

  return (
    <View style={[styles.container, { backgroundColor: themeStyles.bg }]}>
      {/* Перемикач теми */}
      <View style={styles.themeRow}>
        <Text style={{ color: themeStyles.text }}>🌙 Темна тема</Text>
        <Switch value={isDark} onValueChange={toggleTheme} />
      </View>

      <Text style={[styles.title, { color: themeStyles.text }]}>Значення: {count}</Text>

      <View style={styles.btnRow}>
        <Pressable style={styles.btn} onPress={() => setCount(count + 1)}>
          <Text style={styles.btnText}>+1</Text>
        </Pressable>
        <Pressable style={[styles.btn, { backgroundColor: "#e67e22" }]} onPress={() => setCount(count - 1)}>
          <Text style={styles.btnText}>-1</Text>
        </Pressable>
        <Pressable style={[styles.btn, { backgroundColor: "#e74c3c" }]} onPress={() => setCount(0)}>
          <Text style={styles.btnText}>Скинути</Text>
        </Pressable>
      </View>

      <View style={[styles.autoRow, { backgroundColor: themeStyles.card, borderColor: themeStyles.border }]}>
        <Text style={{ color: themeStyles.text, fontSize: 16 }}>Авто-додавання (+1/сек)</Text>
        <Switch value={autoIncrement} onValueChange={setAutoIncrement} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  themeRow: { position: "absolute", top: 20, right: 20, flexDirection: "row", alignItems: "center", gap: 10 },
  title: { fontSize: 32, fontWeight: "bold", marginBottom: 30 },
  btnRow: { flexDirection: "row", gap: 10, marginBottom: 40 },
  btn: { backgroundColor: "#4a90e2", paddingVertical: 12, paddingHorizontal: 20, borderRadius: 8 },
  btnText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  autoRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", width: "100%", maxWidth: 300, padding: 15, borderRadius: 10, borderWidth: 1 }
});