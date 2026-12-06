import { useState } from "react";
import { View, Text, FlatList, Pressable, StyleSheet } from "react-native";
import MenuCard from "../components/MenuCard";

const MENU = [
  { id: "1", name: "Samosa", price: 40, details: "Two pieces with mint chutney" },
  { id: "2", name: "Doodh Patti Chai", price: 60 },
  { id: "3", name: "Masala Fries", price: 120, details: "Crispy, with ketchup" },
  { id: "4", name: "Club Sandwich", price: 180 },
  { id: "5", name: "Chicken Burger", price: 250, details: "Grilled patty, cheese, fries" },
];

export default function Index() {
  const [menu, setMenu] = useState(MENU);
  const [count, setCount] = useState(0);
  const [total, setTotal] = useState(0);

  // A tapped card adds that item to the order
  const handleAdd = (price) => {
    setCount(count + 1);
    setTotal(total + price);
  };

  // Clear Order puts both back to zero
  const handleClear = () => {
    setCount(0);
    setTotal(0);
  };

  // Used only to check the empty-list message
  const handleEmpty = () => setMenu([]);
  const handleRestore = () => setMenu(MENU);

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Campus Brew Cafe</Text>
      <Text style={styles.count}>{menu.length} items on the menu</Text>

      <FlatList
        data={menu}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.empty}>No items found</Text>}
        renderItem={({ item }) => (
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
            onPress={() => handleAdd(item.price)}
          />
        )}
      />

      <View style={styles.summary}>
        <Text style={styles.summaryText}>Items: {count}</Text>
        <Text style={styles.summaryText}>Total: Rs. {total}</Text>
      </View>

      <Pressable style={[styles.btn, styles.clearBtn]} onPress={handleClear}>
        <Text style={styles.btnText}>Clear Order</Text>
      </Pressable>

      <View style={styles.actions}>
        <Pressable style={styles.btn} onPress={handleEmpty}>
          <Text style={styles.btnText}>Empty menu</Text>
        </Pressable>
        <Pressable style={styles.btn} onPress={handleRestore}>
          <Text style={styles.btnText}>Restore menu</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 20, paddingTop: 60, backgroundColor: "#FBF6EE" },
  title: { fontSize: 28, fontWeight: "700", color: "#3B2314" },
  count: { fontSize: 16, color: "#7A5C45", marginVertical: 10 },
  empty: { fontSize: 18, textAlign: "center", marginTop: 40, color: "#7A5C45" },
  summary: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: "#D9C4A8",
  },
  summaryText: { fontSize: 18, fontWeight: "700", color: "#3B2314" },
  actions: { flexDirection: "row", gap: 10, marginTop: 10 },
  btn: { flex: 1, backgroundColor: "#3B2314", padding: 12, borderRadius: 8 },
  clearBtn: { backgroundColor: "#B5541C", flex: 0 },
  btnText: { color: "#FBF6EE", textAlign: "center", fontWeight: "600" },
});