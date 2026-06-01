import React, { useState, useEffect } from "react";
import { View, Text, TextInput, Pressable, FlatList, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useAppTheme } from "../_layout";

interface TodoItem {
  id: string;
  text: string;
}

export default function TodoScreen() {
  const { themeStyles } = useAppTheme();
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [inputText, setInputText] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    async function loadTodos() {
      const saved = await AsyncStorage.getItem("@todo_list");
      if (saved) setTodos(JSON.parse(saved));
    }
    loadTodos();
  }, []);

  const saveAndNotify = async (newList: TodoItem[], msg: string) => {
    setTodos(newList);
    await AsyncStorage.setItem("@todo_list", JSON.stringify(newList));
    setNotification(msg);
    setTimeout(() => setNotification(null), 2000);
  };

  const handleAddOrEdit = () => {
    if (!inputText.trim()) return;

    if (editingId) {
      const updated = todos.map(t => t.id === editingId ? { ...t, text: inputText } : t);
      saveAndNotify(updated, "Справу відредаговано!");
      setEditingId(null);
    } else {
      const newItem = { id: Date.now().toString(), text: inputText };
      saveAndNotify([...todos, newItem], "Додано нову справу!");
    }
    setInputText("");
  };

  const handleDelete = (id: string) => {
    const filtered = todos.filter(t => t.id !== id);
    saveAndNotify(filtered, "Справу видалено!");
  };

  const startEdit = (item: TodoItem) => {
    setInputText(item.text);
    setEditingId(item.id);
  };

  return (
    <View style={[styles.container, { backgroundColor: themeStyles.bg }]}>
      {/* Візуальне сповіщення */}
      {notification && (
        <View style={styles.toast}>
          <Text style={styles.toastText}>{notification}</Text>
        </View>
      )}

      <View style={styles.inputRow}>
        <TextInput
          style={[styles.input, { backgroundColor: themeStyles.card, color: themeStyles.text, borderColor: themeStyles.border }]}
          placeholder="Що потрібно зробити?"
          placeholderTextColor="#888"
          value={inputText}
          onChangeText={setInputText}
        />
        <Pressable style={styles.addBtn} onPress={handleAddOrEdit}>
          <Text style={styles.addBtnText}>{editingId ? "Зберегти" : "Додати"}</Text>
        </Pressable>
      </View>

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        style={{ width: "100%" }}
        renderItem={({ item }) => (
          <View style={[styles.todoItem, { backgroundColor: themeStyles.card, borderColor: themeStyles.border }]}>
            <Text style={[styles.todoText, { color: themeStyles.text }]}>{item.text}</Text>
            <View style={{ flexDirection: "row", gap: 10 }}>
              <Pressable onPress={() => startEdit(item)}><Text style={{ color: "#4a90e2" }}>Редагувати</Text></Pressable>
              <Pressable onPress={() => handleDelete(item.id)}><Text style={{ color: "#e74c3c" }}>Видалити</Text></Pressable>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, alignItems: "center" },
  toast: { position: "absolute", top: 10, backgroundColor: "#2ecc71", paddingVertical: 8, paddingHorizontal: 20, borderRadius: 20, zIndex: 10 },
  toastText: { color: "#fff", fontWeight: "bold" },
  inputRow: { flexDirection: "row", width: "100%", gap: 10, marginBottom: 20 },
  input: { flex: 1, borderWidth: 1, padding: 12, borderRadius: 8, fontSize: 16 },
  addBtn: { backgroundColor: "#2ecc71", justifyContent: "center", paddingHorizontal: 15, borderRadius: 8 },
  addBtnText: { color: "#fff", fontWeight: "bold" },
  todoItem: { flexDirection: "row", justifyContent: "space-between", width: "100%", padding: 15, borderRadius: 8, borderWidth: 1, marginBottom: 10, alignItems: "center" },
  todoText: { fontSize: 16, flex: 1 }
});