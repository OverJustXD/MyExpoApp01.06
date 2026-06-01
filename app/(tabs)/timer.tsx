import React, { useState, useEffect } from "react";
import { View, Text, TextInput, Pressable, Alert, StyleSheet } from "react-native";
import { useAppTheme } from "../_layout";

export default function TimerScreen() {
  const { themeStyles } = useAppTheme();
  const [initialInput, setInitialInput] = useState("60"); 
  const [timeLeft, setTimeLeft] = useState(60);
  const [isActive, setIsActive] = useState(false);

useEffect(() => {
    let interval: any; 

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
      Alert.alert("Час вийшов!", "Ваш таймер досяг нуля.");
    }

    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const handleStart = () => {
    setIsActive(true);
  };

  const handlePause = () => {
    setIsActive(false);
  };

  const handleReset = () => {
    setIsActive(false);
    const secs = parseInt(initialInput, 10);
    setTimeLeft(isNaN(secs) ? 0 : secs);
  };

  const handleInputChange = (text: string) => {
    setInitialInput(text);
    if (!isActive) {
      const secs = parseInt(text, 10);
      setTimeLeft(isNaN(secs) ? 0 : secs);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: themeStyles.bg }]}>
      <Text style={[styles.timerText, { color: themeStyles.text }]}>
        {timeLeft} <Text style={{ fontSize: 24 }}>сек</Text>
      </Text>

      <View style={styles.inputContainer}>
        <Text style={{ color: themeStyles.text }}>Стартовий час (сек): </Text>
        <TextInput
          style={[styles.input, { backgroundColor: themeStyles.card, color: themeStyles.text, borderColor: themeStyles.border }]}
          keyboardType="number-pad"
          value={initialInput}
          onChangeText={handleInputChange}
          editable={!isActive} 
        />
      </View>

      <View style={styles.btnRow}>
        {!isActive ? (
          <Pressable style={[styles.btn, { backgroundColor: "#2ecc71" }]} onPress={handleStart}>
            <Text style={styles.btnText}>Старт</Text>
          </Pressable>
        ) : (
          <Pressable style={[styles.btn, { backgroundColor: "#f39c12" }]} onPress={handlePause}>
            <Text style={styles.btnText}>Пауза</Text>
          </Pressable>
        )}

        <Pressable style={[styles.btn, { backgroundColor: "#e74c3c" }]} onPress={handleReset}>
          <Text style={styles.btnText}>Скинути</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  timerText: { fontSize: 72, fontWeight: "bold", marginBottom: 20 },
  inputContainer: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 40 },
  input: { borderWidth: 1, padding: 8, width: 80, borderRadius: 6, textAlign: "center", fontSize: 16 },
  btnRow: { flexDirection: "row", gap: 15 },
  btn: { paddingVertical: 12, paddingHorizontal: 30, borderRadius: 8, minWidth: 110, alignItems: "center" },
  btnText: { color: "#fff", fontWeight: "bold", fontSize: 16 }
});