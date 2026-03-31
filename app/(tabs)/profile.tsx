import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";

type User = {
  email: string;
};

export default function ProfileScreen() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const isLogged = await AsyncStorage.getItem("isLogged");

    if (isLogged !== "true") {
      router.replace("/");
      return;
    }

    const storedUser = await AsyncStorage.getItem("currentUser");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem("isLogged");
    await AsyncStorage.removeItem("currentUser");
    router.replace("/");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profil</Text>

      {user ? (
        <View style={styles.card}>
          <Text style={styles.label}>Email :</Text>
          <Text style={styles.value}>{user.email}</Text>
          <TouchableOpacity
            style={styles.logoutButton}
            activeOpacity={0.85}
            onPress={handleLogout}
          >
            <Text style={styles.logoutButtonText}>Se déconnecter</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <Text style={styles.noUser}>Chargement des informations...</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#121212",
    padding: 25,
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 30,
    color: "#ff9b65",
    letterSpacing: 1.2,
  },

  card: {
    backgroundColor: "#181818",
    padding: 32,
    borderRadius: 20,
    width: "100%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
    marginBottom: 10,
    alignItems: "center",
  },

  label: {
    fontSize: 15,
    color: "#b3b3b3",
    marginBottom: 6,
    letterSpacing: 0.2,
    alignSelf: "flex-start",
  },

  value: {
    fontSize: 20,
    fontWeight: "600",
    color: "#fff",
    marginBottom: 28,
    alignSelf: "flex-start",
  },

  logoutButton: {
    backgroundColor: "#ff9b65",
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 16,
    shadowColor: "#ff9b65",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 7,
    marginTop: 8,
    width: "100%",
    alignItems: "center",
    // Simulate a hover effect with opacity on press (handled by activeOpacity)
    // For web, add a pseudo-hover
  },
  logoutButtonText: {
    color: "#181818",
    fontSize: 16,
    fontWeight: "bold",
    letterSpacing: 0.5,
  },

  noUser: {
    color: "#888",
    fontSize: 16,
    textAlign: "center",
    marginTop: 18,
  },
});