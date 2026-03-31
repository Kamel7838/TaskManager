import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function NewTaskScreen() {

  const [task, setTask] = useState("");

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const isLogged = await AsyncStorage.getItem("isLogged");

    if (isLogged !== "true") {
      router.replace("/");
    }
  };

  const addTask = async () => {

    if (task.trim() === "") {
      Alert.alert("Erreur", "Veuillez saisir une tâche");
      return;
    }

    const storedTasks = await AsyncStorage.getItem("tasks");
    const tasks = storedTasks ? JSON.parse(storedTasks) : [];

    const newTask = {
      id: Date.now(),
      title: task
    };

    tasks.push(newTask);

    await AsyncStorage.setItem("tasks", JSON.stringify(tasks));

    Alert.alert("Succès", "Tâche ajoutée");

    setTask("");

    router.replace("/tasks");
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Nouvelle tâche</Text>

      <TextInput
        style={styles.input}
        placeholder="Titre de la tâche"
        value={task}
        onChangeText={setTask}
      />

      <TouchableOpacity style={styles.button} onPress={addTask}>
        <Text style={styles.buttonText}>Ajouter</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    padding: 25,
    backgroundColor: "#f5f7fa"
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center"
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 12,
    borderRadius: 8,
    marginBottom: 20
  },

  button: {
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 8,
    alignItems: "center"
  },

  buttonText: {
    color: "white",
    fontWeight: "bold"
  }

});