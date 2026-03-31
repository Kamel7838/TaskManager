import { default as AsyncStorage, default as multiRemove } from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  const [isLogged, setIsLogged] = useState(false);

  useEffect(() => {
    checkLogin();
  }, []);

  const checkLogin = async () => {
    const value = await AsyncStorage.getItem("isLogged");
    if (value === "true") setIsLogged(true);
  };

  const logout = async () => {
    await AsyncStorage.removeItem("isLogged");
    setIsLogged(false);
  };

  const clearOldData = async () => {
    await multiRemove(['user', 'users', 'isLogged']);
    setIsLogged(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>TaskManager</Text>

      {!isLogged ? (
        <>
          <Text style={styles.subtitle}>Gérez vos tâches facilement</Text>

          <TouchableOpacity style={styles.button} onPress={() => router.push("/login")}>
            <Text style={styles.buttonText}>Connexion</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.buttonOutline} onPress={() => router.push("/signup")}>
            <Text style={styles.buttonOutlineText}>Inscription</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.clearButton} onPress={clearOldData}>
            <Text style={styles.clearButtonText}>Effacer les anciennes données</Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <Text style={styles.subtitle}>Bienvenue ! Vous êtes connecté.</Text>

          <TouchableOpacity style={styles.button} onPress={() => router.push("/tasks")}>
            <Text style={styles.buttonText}>Voir mes tâches</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.logout} onPress={logout}>
            <Text style={styles.logoutText}>Se déconnecter</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 30,
    backgroundColor: "#121212", // fond sombre
  },

  title: {
    fontSize: 36,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#ff9b65", // couleur accentuée
  },

  subtitle: {
    fontSize: 16,
    marginBottom: 30,
    textAlign: "center",
    color: "#ccc",
  },

  button: {
    backgroundColor: "#ff9b65",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 12,
    width: 220,
    alignItems: "center",
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },

  buttonOutline: {
    borderWidth: 2,
    borderColor: "#ff9b65",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 12,
    width: 220,
    alignItems: "center",
  },

  buttonOutlineText: {
    color: "#ff9b65",
    fontWeight: "bold",
    fontSize: 18,
  },

  clearButton: {
    marginTop: 20,
    borderWidth: 2,
    borderColor: "#ff9b65",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 12,
    width: 220,
    alignItems: "center",
  },

  clearButtonText: {
    color: "#ff9b65",
    fontWeight: "bold",
    fontSize: 16,
  },

  logout: {
    marginTop: 20,
  },

  logoutText: {
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: 16,
  },
});