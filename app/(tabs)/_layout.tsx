import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Tabs } from "expo-router";
import {
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

function CustomHeader() {
  return (
    <SafeAreaView edges={["top"]} style={styles.headerWrapper}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#0f172a"
        translucent={true}
      />

      <View style={styles.headerContainer}>
        {/* Search Bar */}
        <View style={styles.searchBox}>
          <Ionicons
            name="search"
            size={20}
            color="#94a3b8"
            style={{ marginRight: 8 }}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Cari semen, besi, pipa..."
            placeholderTextColor="#94a3b8"
            underlineColorAndroid="transparent"
          />
        </View>

        {/* Icon Keranjang */}
        <TouchableOpacity style={styles.iconBtn} activeOpacity={0.7}>
          <Ionicons name="cart-outline" size={26} color="#ffffff" />
          <View style={styles.badge}>
            <Text style={styles.badgeText}>3</Text>
          </View>
        </TouchableOpacity>

        {/* Icon Chat */}
        <TouchableOpacity style={styles.iconBtn} activeOpacity={0.7}>
          <Ionicons name="chatbubbles-outline" size={24} color="#ffffff" />
          <View style={styles.badge}>
            <Text style={styles.badgeText}>1</Text>
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

export default function TabLayout() {
  return (
    <View style={{ flex: 1, backgroundColor: "#f1f5f9" }}>
      <Tabs
        screenOptions={{
          header: () => <CustomHeader />,
          tabBarActiveTintColor: "#2563eb",
          tabBarInactiveTintColor: "#94a3b8",
          tabBarShowLabel: true,
          tabBarStyle: {
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            elevation: 0,
            backgroundColor: "#ffffff",
            borderTopWidth: 1,
            borderTopColor: "#f1f5f9",
            height: Platform.OS === "ios" ? 85 : 65,
            paddingBottom: Platform.OS === "ios" ? 25 : 10,
            paddingTop: 10,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: -4 },
            shadowOpacity: 0.05,
            shadowRadius: 10,
          },
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: "700",
            marginTop: 4,
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Beranda",
            tabBarIcon: ({ color, focused }) => (
              <View style={focused ? styles.iconActiveBg : null}>
                <Ionicons
                  name={focused ? "home" : "home-outline"}
                  size={22}
                  color={color}
                />
              </View>
            ),
          }}
        />

        <Tabs.Screen
          name="profile"
          options={{
            title: "Profil",
            tabBarIcon: ({ color, focused }) => (
              <View style={focused ? styles.iconActiveBg : null}>
                <Ionicons
                  name={focused ? "person" : "person-outline"}
                  size={22}
                  color={color}
                />
              </View>
            ),
          }}
        />
      </Tabs>

      {/* --- FLOATING AI POTA --- */}
      <View style={styles.floatingPotaContainer}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => alert("Halo! Saya AI POTA, asisten cerdas Anda.")}
          style={styles.potaTouchable}
        >
          <LinearGradient
            colors={["#3b82f6", "#1d4ed8"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.potaInner}
          >
            <Ionicons name="sparkles" size={18} color="#ffffff" />
            <Text style={styles.potaText}>POTA</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerWrapper: {
    backgroundColor: "#0f172a",
    width: "100%",
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#0f172a",
    gap: 12,
  },
  searchBox: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1e293b",
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 42,
    borderWidth: 1,
    borderColor: "#334155",
  },
  searchInput: {
    flex: 1,
    color: "#ffffff",
    fontSize: 14,
    paddingVertical: 0,
  },
  iconBtn: {
    position: "relative",
    padding: 6,
  },
  badge: {
    position: "absolute",
    top: 0,
    right: 0,
    backgroundColor: "#ef4444",
    borderRadius: 12,
    minWidth: 18,
    height: 18,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#0f172a",
  },
  badgeText: {
    color: "white",
    fontSize: 9,
    fontWeight: "bold",
  },
  iconActiveBg: {
    backgroundColor: "#eff6ff",
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 20,
  },
  floatingPotaContainer: {
    position: "absolute",
    bottom: Platform.OS === "ios" ? 100 : 85,
    right: 20,
    zIndex: 9999,
    shadowColor: "#1d4ed8",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
    backgroundColor: "transparent",
    borderRadius: 30,
  },
  potaTouchable: {
    borderRadius: 30,
    overflow: "hidden",
  },
  potaInner: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 22,
    borderRadius: 30,
    gap: 8,
  },
  potaText: {
    color: "#ffffff",
    fontWeight: "800",
    fontSize: 15,
    letterSpacing: 1,
  },
});
