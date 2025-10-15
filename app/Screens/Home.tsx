import { Text, View, TouchableOpacity } from "react-native";
import { router } from "expo-router";

export default function Index() {
  return (
    <View className="flex-1 bg-[#F2F2F2] items-center justify-center">
      <TouchableOpacity
        className="bg-white mt-3 px-4 py-3 rounded-3xl self-center items-center"
        style={{ width: 320 }}
        onPress={() => router.push("/utility/report")}
      >
        <Text>Report</Text>
      </TouchableOpacity>
    </View>
  );
}
