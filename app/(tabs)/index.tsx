import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const CATEGORIES = [
  { id: 1, name: "Semen", icon: "layers" },
  { id: 2, name: "Besi Baja", icon: "construct" },
  { id: 3, name: "Pasir", icon: "apps" },
  { id: 4, name: "Batu Bata", icon: "cube" },
  { id: 5, name: "Keramik", icon: "grid" },
  { id: 6, name: "Cat", icon: "color-palette" },
  { id: 7, name: "Pipa", icon: "water" },
  { id: 8, name: "Lainnya", icon: "grid-outline" },
];

const PRODUCTS = [
  {
    id: 1,
    name: "Semen Tiga Roda 40kg",
    price: 55000,
    sold: "1.2RB",
    image: "https://placehold.co/200x200/e2e8f0/475569?text=Semen",
  },
  {
    id: 2,
    name: "Besi Beton Ulir 10mm SNI",
    price: 72000,
    originalPrice: 75000,
    sold: "850",
    image: "https://placehold.co/200x200/e2e8f0/475569?text=Besi",
  },
  {
    id: 3,
    name: "Bata Merah Press (Per 1000)",
    price: 750000,
    sold: "300",
    image: "https://placehold.co/200x200/e2e8f0/475569?text=Bata",
  },
  {
    id: 4,
    name: "Cat Tembok Dulux 25kg",
    price: 1250000,
    originalPrice: 1300000,
    sold: "120",
    image: "https://placehold.co/200x200/e2e8f0/475569?text=Cat",
  },
];

export default function HomeScreen() {
  const formatRp = (num: number) => "Rp " + num.toLocaleString("id-ID");

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.bannerContainer}>
        <Image
          source={{
            uri: "https://placehold.co/800x400/2563eb/ffffff?text=DISKON+MATERIAL+GROSIR",
          }}
          style={styles.bannerImage}
        />
      </View>

      <View style={styles.categoryContainer}>
        {CATEGORIES.map((cat) => (
          <TouchableOpacity key={cat.id} style={styles.categoryItem}>
            <View style={styles.categoryIconBox}>
              <Ionicons name={cat.icon as any} size={24} color="#0f172a" />
            </View>
            <Text style={styles.categoryText}>{cat.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Rekomendasi Proyek</Text>
        <TouchableOpacity>
          <Text style={styles.seeAllText}>Lihat Semua</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.productGrid}>
        {PRODUCTS.map((product) => (
          <TouchableOpacity
            key={product.id}
            style={styles.productCard}
            activeOpacity={0.8}
          >
            <Image
              source={{ uri: product.image }}
              style={styles.productImage}
            />
            <View style={styles.productInfo}>
              <Text style={styles.productName} numberOfLines={2}>
                {product.name}
              </Text>
              {product.originalPrice && (
                <View style={styles.discountRow}>
                  <Text style={styles.originalPrice}>
                    {formatRp(product.originalPrice)}
                  </Text>
                  <View style={styles.discountBadge}>
                    <Text style={styles.discountText}>Promo</Text>
                  </View>
                </View>
              )}
              <Text style={styles.productPrice}>{formatRp(product.price)}</Text>
              <Text style={styles.soldText}>{product.sold} Terjual</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
      <View style={{ height: 120 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f1f5f9" },
  bannerContainer: { padding: 16 },
  bannerImage: { width: "100%", height: 140, borderRadius: 15 },
  categoryContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    padding: 16,
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
  },
  categoryItem: { width: "25%", alignItems: "center", marginBottom: 16 },
  categoryIconBox: {
    width: 52,
    height: 52,
    borderRadius: 15,
    backgroundColor: "#f8fafc",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#f1f5f9",
  },
  categoryText: {
    fontSize: 12,
    color: "#1e293b",
    textAlign: "center",
    fontWeight: "600",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    marginTop: 20,
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 18, fontWeight: "800", color: "#0f172a" },
  seeAllText: { fontSize: 14, color: "#2563eb", fontWeight: "700" },
  productGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 12,
    justifyContent: "space-between",
  },
  productCard: {
    width: "48%",
    backgroundColor: "white",
    borderRadius: 15,
    marginBottom: 16,
    overflow: "hidden",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  productImage: { width: "100%", height: 160 },
  productInfo: { padding: 12 },
  productName: {
    fontSize: 14,
    color: "#1e293b",
    fontWeight: "bold",
    height: 40,
  },
  discountRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 5,
  },
  originalPrice: {
    fontSize: 11,
    color: "#94a3b8",
    textDecorationLine: "line-through",
  },
  discountBadge: {
    backgroundColor: "#fef2f2",
    paddingHorizontal: 4,
    borderRadius: 4,
  },
  discountText: { fontSize: 10, color: "#ef4444", fontWeight: "bold" },
  productPrice: {
    fontSize: 17,
    fontWeight: "900",
    color: "#2563eb",
    marginVertical: 4,
  },
  soldText: { fontSize: 12, color: "#64748b" },
});
