import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    const checkLoginStatus = async () => {
      try {
        const isLogged = await AsyncStorage.getItem("isLogged");
        if (isLogged === "true") {
          router.replace("/tasks");
        }
      } catch (error) {
        console.log("Erreur lors de la vérification de la connexion :", error);
      }
    };
    checkLoginStatus();
  }, []);

  type User = {
    user : string;
    email: string;
    password: string;
  };

  const handleLogin = async () => {
    try {
      const storedUsers = await AsyncStorage.getItem("users");

      if (!storedUsers) {
        Alert.alert("Erreur", "Aucun utilisateur enregistré");
        return;
      }

      const users = JSON.parse(storedUsers);

      const matchedUser = users.find(
        (user) => String(user.email) === String(email) && String(user.password) === String(password)
      );

      if (matchedUser) {
        await AsyncStorage.setItem("isLogged", "true");
        await AsyncStorage.setItem("currentUser", JSON.stringify(matchedUser));
        router.replace("/tasks");
      } else {
        Alert.alert("Erreur", "Email ou mot de passe incorrect");
      }
    } catch (error) {
      console.log("Erreur connexion :", error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Connexion</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#888"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Mot de passe"
        placeholderTextColor="#888"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Se connecter</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 25,
    backgroundColor: "#121212", // Fond sombre
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 30,
    textAlign: "center",
    color: "#ffffff", // texte clair
  },

  input: {
    backgroundColor: "#1e1e1e", // input sombre
    color: "#fff",
    borderWidth: 1,
    borderColor: "#333",
    padding: 14,
    borderRadius: 12,
    marginBottom: 15,
    fontSize: 16,
  },

  button: {
    backgroundColor: "#ff9b65", // bleu moderne
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5, // ombre Android
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },
});