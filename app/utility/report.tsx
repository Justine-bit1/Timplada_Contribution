import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";

const Report = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState<string | null>(null);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });
    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const getFilename = (uri: string) => {
    const parts = uri.split("/");
    return parts[parts.length - 1];
  };

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-[#F8F9FA]"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 20,
        }}
      >
        {/* Header */}
        <View
          className="flex-row bg-[#F8F9FA] p-4 items-center"
          style={{
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 6 },
            shadowRadius: 8,
            elevation: 10,
          }}
        >
          <TouchableOpacity onPress={() => router.back()}>
            <MaterialIcons name="chevron-left" size={34} />
          </TouchableOpacity>
          <Text className="font-bold ml-2 text-lg">Report an Issue</Text>
        </View>

        {/* Main Card */}
        <View
          className="mt-5 self-center rounded-3xl shadow-md p-5"
          style={{
            width: 350,
            backgroundColor: "white",
          }}
        >
          {/* Title Input */}
          <TextInput
            placeholder="Report title"
            placeholderTextColor="#555"
            value={title}
            onChangeText={setTitle}
            multiline
            textAlignVertical="top"
            className="text-base font-semibold mb-3 border-b border-gray-200 pb-1 text-black"
            style={{
              width: "100%",
              minHeight: 40,
            }}
          />

          {/* Description Input */}
          <TextInput
            placeholder="Report description"
            placeholderTextColor="#888"
            value={description}
            onChangeText={setDescription}
            multiline
            textAlignVertical="top"
            className="text-base text-black mb-4"
            style={{
              width: "100%",
              minHeight: 200,
              maxHeight: 800,
            }}
          />

          {/* Image Preview */}
          {image && (
            <View className="flex-row items-center mb-2">
              <MaterialIcons name="insert-photo" size={22} color="#1E88E5" />
              <Text
                numberOfLines={1}
                ellipsizeMode="middle"
                className="ml-2 text-gray-700 text-sm"
              >
                {getFilename(image)}
              </Text>
            </View>
          )}

          {/* Attach Image Button */}
          <TouchableOpacity
            onPress={pickImage}
            className="flex-row items-center mb-3"
          >
            <MaterialIcons name="image" size={22} color="#1E88E5" />
            <Text className="ml-2 text-gray-700">Attach an image</Text>
          </TouchableOpacity>

          {/* Submit Button */}
          <TouchableOpacity className="bg-[#009DFF] py-3 rounded-xl mt-4">
            <Text className="text-white text-center font-bold text-base">
              Report Issue
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Report;
