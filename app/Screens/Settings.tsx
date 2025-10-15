import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import PrivacyPolicy from "../../components/PrivacyPolicy";
import FAQ from "../../components/FAQ";

const Settings: React.FC = () => {
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  const toggleExpand = (item: string) => {
    setExpandedItem(expandedItem === item ? null : item);
  };

  return (
    <View className="flex-1 bg-[#F2F2F2]">
      {/* Header */}
      <View
        className="flex-row bg-[#F8F9FA] p-4 justify-center"
        style={{
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 6 },
          shadowRadius: 8,
          elevation: 10,
        }}
      >
        <Text className="font-bold text-lg">Settings</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        {/* My Account Section */}
        <View className="mt-6">
          <Text className="mb-5 ml-6 text-black font-semibold text-lg">
            My Account
          </Text>

          <TouchableOpacity
            className="flex-row justify-between items-center bg-white py-4 px-5 border border-[#AAAAAA]"
            style={{ borderWidth: 0.8 }}
          >
            <Text className="text-black text-lg">Edit Profile</Text>
            <MaterialIcons name="chevron-right" size={24} color="#888" />
          </TouchableOpacity>

          <TouchableOpacity
            className="flex-row justify-between items-center bg-white py-4 px-5 border-b border-[#AAAAAA]"
            style={{ borderBottomWidth: 0.8 }}
          >
            <Text className="text-black text-lg">Logout</Text>
            <MaterialIcons name="chevron-right" size={24} color="#888" />
          </TouchableOpacity>
        </View>

        {/* Support Section */}
        <View className="mt-6">
          <Text className="mb-5 ml-6 text-black font-semibold text-lg">
            Support
          </Text>
          {/* Privacy Policy */}
          <TouchableOpacity
            onPress={() => toggleExpand("privacy")}
            className="flex-row justify-between items-center bg-white py-4 px-5 border-y border-[#AAAAAA]"
            style={{ borderBottomWidth: 0.8, borderTopWidth: 0.8 }}
          >
            <Text className="text-black text-lg">Privacy Policy</Text>
            <MaterialIcons
              name={
                expandedItem === "privacy"
                  ? "keyboard-arrow-up"
                  : "keyboard-arrow-down"
              }
              size={24}
              color="#888"
            />
          </TouchableOpacity>
          {expandedItem === "privacy" && <PrivacyPolicy />}

          {/* FAQ */}
          <TouchableOpacity
            onPress={() => toggleExpand("faq")}
            className="flex-row justify-between items-center bg-white py-4 px-5 border-b border-[#AAAAAA]"
            style={{ borderBottomWidth: 0.8 }}
          >
            <Text className="text-black text-lg">
              Frequently Asked Questions
            </Text>
            <MaterialIcons
              name={
                expandedItem === "faq"
                  ? "keyboard-arrow-up"
                  : "keyboard-arrow-down"
              }
              size={24}
              color="#888"
            />
          </TouchableOpacity>
          {expandedItem === "faq" && <FAQ />}
        </View>
      </ScrollView>
    </View>
  );
};

export default Settings;
