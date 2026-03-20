import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import MetalCard from "../components/MetalCard";

export default function HomeScreen() {
  const [metals, setMetals] = useState([
    { name: "Gold", loading: true },
    { name: "Silver", loading: true },
    { name: "Platinum", loading: true },
    { name: "Palladium", loading: true }
  ]);

  const [error, setError] = useState(null);

  useEffect(() => {
    const timers = metals.map((item, index) =>
      setTimeout(() => {
        try {
          const data = {
            Gold: { price: 6000, open: 5950, close: 5980 },
            Silver: { price: 75, open: 70, close: 72 },
            Platinum: { price: 2500, open: 2450, close: 2480 },
            Palladium: { price: 3000, open: 2900, close: 2950 }
          };

          setMetals(prev =>
            prev.map(m =>
              m.name === item.name
                ? {
                    ...m,
                    ...data[m.name],
                    time: new Date().toLocaleTimeString(),
                    loading: false
                  }
                : m
            )
          );
        } catch {
          setError("Something went wrong!");
        }
      }, 1000 + index * 700)
    );

    return () => timers.forEach(clearTimeout);
  }, []);

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={{ color: "red" }}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Metal Prices</Text>

      <FlatList
        data={metals}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => <MetalCard metal={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
  flex: 1,
  padding: 20,
  backgroundColor: "#f5f5f5"
},
  
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: {
  fontSize: 26,
  fontWeight: "bold",
  marginBottom: 20,
  color: "#222"
}
});