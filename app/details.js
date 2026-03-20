import { View, Text, StyleSheet } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function Details() {
  const { metal } = useLocalSearchParams();

  let data = null;

  try {
    if (metal) {
      data = JSON.parse(metal);
    }
  } catch (e) {
    console.log("Parse error:", e);
  }

  if (!data) {
    return (
      <View style={styles.center}>
        <Text style={{ color: "red" }}>No data found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{data.name} Details</Text>

        <Text style={styles.item}>💰 Price: ₹{data.price}</Text>
        <Text style={styles.item}>📈 Opening: ₹{data.open}</Text>
        <Text style={styles.item}>📉 Closing: ₹{data.close}</Text>
        <Text style={styles.item}>
          📅 Date: {new Date().toDateString()}
        </Text>
        <Text style={styles.item}>⏰ Time: {data.time}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    padding: 20,
  },

  card: {
    backgroundColor: "#1e293b",
    padding: 20,
    borderRadius: 12,
    marginTop: 20,

  
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#fff",
  },

  item: {
    fontSize: 18,
    marginBottom: 10,
    color: "#e2e8f0",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});