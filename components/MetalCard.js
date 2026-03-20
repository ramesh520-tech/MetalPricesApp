import { useRouter } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

export default function MetalCard({ metal }) {
  const router = useRouter();

  return (
    <TouchableOpacity
      onPress={() =>
        router.push({
          pathname: "/details",
          params: {
            metal: JSON.stringify(metal) 
          }
        })
      }
    >
      <View style={{ padding: 15, backgroundColor: "#fff", marginBottom: 10, borderRadius: 10 }}>
        <Text style={{ fontSize: 18, fontWeight: "bold", color:"black" }}>
          {metal.name}
        </Text>

        {metal.loading ? (
          <Text>Loading...</Text>
        ) : (
          <>
            <Text style={{color:"black"}}>₹{metal.price}</Text>
            <Text style={{color:"black"}}>Updated: {metal.time}</Text>
          </>
        )}
      </View>
    </TouchableOpacity>
  );
}