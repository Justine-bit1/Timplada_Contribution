import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { router } from "expo-router";

const Jobs = () => {
  return (
    <View className="flex-1 bg-[#F2F2F2] items-center justify-center">
      <TouchableOpacity
        className="bg-white mt-3 px-4 py-3 rounded-3xl self-center items-center"
        style={{ width: 320 }}
        onPress={() => router.push("/utility/Job_Apply")}
      >
        <Text>Apply Now</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Jobs;
