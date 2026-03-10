import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.appName}>Pondasikita</Text>
        <Text style={styles.subtitle}>B2B Material Bangunan</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.welcomeText}>Selamat Datang, Mitra!</Text>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Mulai Belanja Material</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc", // Warna background sama kayak web admin Anda
  },
  header: {
    padding: 20,
    backgroundColor: "#0f172a", // Warna primary dark B2B
    alignItems: "center",
    paddingTop: 50, // Memberi jarak dari poni/kamera HP
  },
  appName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#ffffff",
  },
  subtitle: {
    fontSize: 12,
    color: "#94a3b8",
    marginTop: 4,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  welcomeText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1e293b",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#2563eb",
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 10,
    elevation: 3, // Shadow tipis di Android
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
