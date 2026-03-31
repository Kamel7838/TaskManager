import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface Task {
  id: string;
  title: string;
}

export default function TasksScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    const checkLoginAndLoadTasks = async () => {
      try {
        const [isLogged, currentUser] = await Promise.all([
          AsyncStorage.getItem("isLogged"),
          AsyncStorage.getItem("currentUser"),
        ]);
        if (isLogged === "true" && currentUser) {
          const parsedUser = JSON.parse(currentUser);
          if (parsedUser.email && isMounted) {
            setUserEmail(parsedUser.email);
            loadTasks(parsedUser.email);
            return;
          }
        }
        if (isMounted) {
          router.replace("/login");
        }
      } catch (e) {
        if (isMounted) {
          router.replace("/login");
        }
      }
    };
    checkLoginAndLoadTasks();
    return () => {
      isMounted = false;
    };
  }, []);

  const loadTasks = async (email: string) => {
    const storedTasks = await AsyncStorage.getItem(`tasks_${email}`);
    if (storedTasks) setTasks(JSON.parse(storedTasks));
  };

  const logout = async () => {
    await AsyncStorage.removeItem("isLogged");
    await AsyncStorage.removeItem("currentUserEmail");
    router.replace("/login");
  };

  return (
    <View style={styles.container}>
      {/* Title */}
      <Text style={styles.title}>📝 Mes tâches</Text>

      {/* Task List */}
      <ScrollView style={styles.taskList}>
        {tasks.length === 0 && <Text style={styles.noTasks}>Aucune tâche pour le moment.</Text>}

        {tasks.map((task) => (
          <View key={task.id} style={styles.task}>
            <Text style={styles.taskText}>{task.title}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Buttons */}
      <TouchableOpacity style={styles.button} onPress={() => router.push("/tasks/new")}>
        <Text style={styles.buttonText}>Créer une tâche</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    padding: 20,
  },

  title: {
    fontSize: 36,         // un peu plus grand
    fontWeight: "bold",
    marginBottom: 25,
    color: "#ff9b65",     // couleur accent moderne
    textAlign: "center",
  },

  taskList: {
    flex: 1,
    marginBottom: 20,
  },

  noTasks: {
    color: "#888",
    textAlign: "center",
    marginTop: 10,
    fontSize: 16,
  },

  task: {
    backgroundColor: "#1e1e1e",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },

  taskText: {
    fontSize: 16,
    color: "#fff",
  },

  button: {
    backgroundColor: "#ff9b65",
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 15,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },

  profileButton: {
    alignItems: "center",
    marginBottom: 15,
  },

  profileText: {
    color: "#ff9b65",
    fontWeight: "500",
    fontSize: 16,
  },

  logoutText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});