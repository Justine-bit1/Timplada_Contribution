import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  LayoutAnimation,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

const faqData = [
  {
    id: "1",
    question: "How do I create an account?",
    answer:
      "To create an account, tap 'Sign Up' and fill in the required information including your name, email, and password.",
  },
  {
    id: "2",
    question: "How do I reset my password?",
    answer:
      "Go to the login screen and tap 'Forgot Password'. Follow the instructions to reset your password via your email.",
  },
  {
    id: "3",
    question: "How do I post a job?",
    answer:
      "After logging in, tap 'Post Job', fill in the job details, and submit. Your job will be visible to potential applicants.",
  },
  {
    id: "4",
    question: "How do I apply for a job?",
    answer:
      "Browse the job listings, tap on a job you’re interested in, and click 'Apply'. Your profile and resume will be sent to the employer.",
  },
  {
    id: "5",
    question: "Pede bang ako nalang pls?",
    answer: "Ikaw naman talaga sir pipiliin ko",
  },
];

const FAQ: React.FC = () => {
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedItem(expandedItem === id ? null : id);
  };

  const renderFAQItem = ({ item }: { item: (typeof faqData)[0] }) => (
    <View className="mb-2">
      <TouchableOpacity
        onPress={() => toggleExpand(item.id)}
        className="flex-row justify-between items-center bg-gray-200 py-2 px-3 rounded"
      >
        <Text className="font-medium text-gray-800 text-xl">
          {item.question}
        </Text>
        <MaterialIcons
          name={
            expandedItem === item.id
              ? "keyboard-arrow-up"
              : "keyboard-arrow-down"
          }
          size={20}
          color="#555"
        />
      </TouchableOpacity>

      {expandedItem === item.id && (
        <View className="bg-white rounded shadow-sm p-3 mt-1">
          <Text
            className="text-gray-800 leading-9 text-justify"
            style={{ fontSize: 15 }}
          >
            {item.answer}
          </Text>
        </View>
      )}
    </View>
  );

  return (
    <View className="px-4 pt-3 bg-white">
      <FlatList
        data={faqData}
        renderItem={renderFAQItem}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        contentContainerStyle={{ paddingTop: 5 }}
      />
    </View>
  );
};

export default FAQ;
