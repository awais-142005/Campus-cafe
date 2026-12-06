import { Pressable, Text, StyleSheet } from "react-native";

export default function MenuCard({ name, price, details, onPress }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onPress={onPress}
    >
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.price}>Rs. {price}</Text>
      <Text style={styles.details}>{details ? details : "No details yet"}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1.5,
    borderColor: "#3B2314",
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
    backgroundColor: "#FFFFFF",
  },
  pressed: { backgroundColor: "#F1E3CF" },
  name: { fontSize: 18, fontWeight: "700", color: "#3B2314" },
  price: { fontSize: 16, color: "#B5541C", marginTop: 2 },
  details: { fontSize: 14, color: "#7A5C45", marginTop: 6 },
});