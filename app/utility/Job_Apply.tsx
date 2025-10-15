import { Image } from "expo-image";
import {
  View,
  Text,
  Dimensions,
  TouchableOpacity,
  ScrollView,
  Modal,
  TextInput,
  FlatList,
} from "react-native";
import { MaterialIcons, Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { BlurView } from "expo-blur";
import { router } from "expo-router";

const { width, height } = Dimensions.get("window");

const jobData = {
  header: {
    user: "John David Buban",
    location: "Marikina City",
    date: "August 16, 2025",
    profilePic: require("../../assets/images/Profile_Pic.jpg"),
    jobImage: require("../../assets/images/Job_Description_Image.jpg"),
  },
  jobDetails: {
    title: "Plumbing Services Electrical Wire Organization",
    description:
      "We are seeking a skilled and detail-oriented technician to assist with residential and commercial plumbing services, as well as the organization and management of electrical wiring systems.",
    responsibilities: [
      "Perform routine plumbing maintenance, installations, and repairs",
      "Assist in organizing and labeling electrical wiring systems",
      "Troubleshoot plumbing and electrical issues on-site",
      "Ensure work meets local building and safety codes",
      "Collaborate with team members to complete projects efficiently",
      "Maintain tools, equipment, and workspaces in good condition",
      "Communicate effectively with clients and supervisors",
    ],
    startingPrice: "₱20,000.00",
  },
  ratings: ["React Native", "Expo", "UI Design"],

  reviews: [
    {
      name: "John Buban Librado",
      profilePic: require("../../assets/images/Profile_Pic.jpg"),
      date: "August 16, 2025",
      rating: 4,
      comment: "Good and responsible client",
    },
    {
      name: "John Buban Librado",
      profilePic: require("../../assets/images/Profile_Pic.jpg"),
      date: "August 16, 2025",
      rating: 4,
      comment: "Good client! malinaw siya sa mga demands niya.",
    },
    {
      name: "John Buban Librado",
      profilePic: require("../../assets/images/Profile_Pic.jpg"),
      date: "August 16, 2025",
      rating: 3,
      comment:
        "Marunong makisama sa workers and nagbibigay meryenda during working hours... Sure! Here's the same job description with Tagalog comments added for context or internal review—useful if you're collaborating with a Filipino team on a job posting UI.",
    },
  ],
};

const ReviewItem: React.FC<{
  name: string;
  profilePic: any;
  date: string;
  rating: number;
  comment: string;
}> = ({ name, profilePic, date, rating, comment }) => {
  const displayRating = rating.toFixed(1);

  return (
    <View className="flex-row mt-4">
      <Image
        source={profilePic}
        style={{ width: 40, height: 40, borderRadius: 20 }}
        contentFit="cover"
      />
      <View className="flex-1 ml-3">
        <View className="flex-row justify-between items-center">
          <Text className="font-bold text-black">{name}</Text>
          <Text className="text-black text-sm">{date}</Text>
        </View>

        <View className="flex-row items-center mt-1">
          <Text className="text-[#00A6FB] font-bold mr-2">{displayRating}</Text>
          {Array.from({ length: 5 }, (_, index) => {
            const diff = rating - index;
            let iconName: keyof typeof Ionicons.glyphMap = "star-outline";

            if (diff >= 1) iconName = "star";
            else if (diff >= 0.5) iconName = "star-half";

            return (
              <Ionicons
                key={index}
                name={iconName}
                size={16}
                color="#00A6FB"
                style={{ marginRight: 2 }}
              />
            );
          })}
        </View>

        <Text className="text-black mt-1">{comment}</Text>
      </View>
    </View>
  );
};

const formatNumber = (value: string) => {
  const numericValue = value.replace(/[^0-9]/g, "");
  if (!numericValue) return "";
  return Intl.NumberFormat("en-US").format(Number(numericValue));
};

export default function App() {
  const [modalVisible, setModalVisible] = useState(false);
  const [price, setPrice] = useState("");

  const totalRatings = jobData.reviews.length;
  const averageRating =
    totalRatings > 0
      ? jobData.reviews.reduce((sum, review) => sum + review.rating, 0) /
        totalRatings
      : 0;

  const displayRating = averageRating.toFixed(1);

  return (
    // Exit Button
    <View className="flex-1 bg-[#F2F2F2]">
      <TouchableOpacity
        style={{
          position: "absolute",
          top: 15,
          right: 15,
          backgroundColor: "#F2F2F2",
          borderRadius: 30,
          padding: 2,
          zIndex: 1,
        }}
        onPress={() => router.push("/Screens/Jobs")}
      >
        <Ionicons name="close" size={18} color="#000"></Ionicons>
      </TouchableOpacity>

      <ScrollView contentContainerStyle={{ paddingBottom: 75 }}>
        {/* Header Image*/}
        <View className="flex-1">
          <View style={{ height: height * 0.25 }}>
            <Image
              source={jobData.header.jobImage}
              style={{ width: "100%", height: "100%" }}
              contentFit="cover"
            />
          </View>

          {/* User Information Header */}
          <View className="flex-row bg-[#FFFFFF] px-3 py-1 items-center">
            <Image
              source={jobData.header.profilePic}
              style={{
                width: 46,
                height: 46,
                borderRadius: 48,
                marginVertical: 10,
                marginRight: 10,
              }}
              contentFit="cover"
            />

            <View className="flex-1">
              <View className="flex-row justify-between items-center w-full">
                <View className="flex-1">
                  <Text
                    className="font-bold text-black"
                    style={{ fontSize: 15 }}
                  >
                    {jobData.header.user}
                  </Text>
                  <Text className="text-black" style={{ fontSize: 13 }}>
                    {jobData.header.location} | {jobData.header.date}
                  </Text>
                </View>

                <TouchableOpacity className="ml-3 items-center">
                  <MaterialIcons name="message" size={24} color="#000" />
                  <Text className="text-black" style={{ fontSize: 13 }}>
                    Message
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>

        {/* Job Description */}
        <View
          className="flex-1 bg-white mt-3 p-5 rounded-3xl self-center"
          style={{ width: 350 }}
        >
          <Text
            className="text-lg font-semibold text-black mb-5"
            style={{ fontSize: 24 }}
          >
            {jobData.jobDetails.title}
          </Text>
          <Text className="text-black leading-6 mb-3 text-justify">
            {jobData.jobDetails.description}
          </Text>

          {jobData.jobDetails.responsibilities.map((item, index) => (
            <Text
              key={index}
              className="text-black leading-6 mb-1 ml-3 text-justify"
            >
              • {item}
            </Text>
          ))}

          <Text className="text-black flex self-end mt-3">
            From{" "}
            <Text className="text-[#00A6FB] font-bold" style={{ fontSize: 20 }}>
              {jobData.jobDetails.startingPrice}
            </Text>
          </Text>
        </View>

        {/* Ratings */}
        <View
          className="bg-white mt-3 px-4 py-3 rounded-3xl self-center"
          style={{ width: 350 }}
        >
          {/* Average Rating */}
          <View className="flex-row justify-between">
            <Text
              className="font-bold text-black mb-2 justify-between"
              style={{ fontSize: 20 }}
            >
              Ratings
            </Text>
            <View className="flex-row items-center mb-2">
              <Text
                className="text-[#00A6FB] font-bold mr-2"
                style={{ fontSize: 20 }}
              >
                {displayRating}
              </Text>
              <View className="flex-row items-center">
                {Array.from({ length: 5 }, (_, index) => {
                  const diff = averageRating - index;
                  let iconName: keyof typeof Ionicons.glyphMap = "star-outline";

                  if (diff >= 1) iconName = "star";
                  else if (diff >= 0.5) iconName = "star-half";

                  return (
                    <Ionicons
                      key={index}
                      name={iconName}
                      size={20}
                      color="#00A6FB"
                      style={{ marginRight: 2 }}
                    />
                  );
                })}
              </View>
            </View>
          </View>

          {/* Reviews */}
          <FlatList
            data={jobData.reviews}
            keyExtractor={(_, index) => index.toString()}
            renderItem={({ item }) => (
              <ReviewItem
                name={item.name}
                profilePic={item.profilePic}
                date={item.date}
                rating={item.rating}
                comment={item.comment}
              />
            )}
            scrollEnabled={false}
            contentContainerStyle={{ paddingBottom: 10 }}
            ItemSeparatorComponent={() => (
              <View
                style={{
                  height: 0.5,
                  backgroundColor: "#000",
                  marginVertical: 10,
                }}
              />
            )}
          />
        </View>
      </ScrollView>

      {/* Sticky Apply Button */}
      <View
        className="absolute bottom-0 left-0 right-0 bg-[#ffffff] px-5 py-4"
        style={{
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: 0.35,
          shadowRadius: 8,
          elevation: 10,
        }}
      >
        <TouchableOpacity
          className="bg-[#00A6FB] py-2 rounded-full"
          activeOpacity={0.8}
          onPress={() => setModalVisible(true)}
        >
          <Text className="text-center text-white text-lg font-bold">
            Apply Now
          </Text>
        </TouchableOpacity>
      </View>

      {/* Modal with BlurView */}
      <Modal
        transparent={true}
        visible={modalVisible}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View className="flex-1 justify-center items-center bg-black/40">
          <BlurView
            intensity={80}
            tint="dark"
            className="absolute top-0 left-0 right-0 bottom-0"
          />

          <View className="bg-white w-80 p-5 rounded-2xl shadow-lg">
            <Text className="font-bold text-black text-lg mb-3">
              {jobData.jobDetails.title}
            </Text>
            <TouchableOpacity
              onPress={() => setModalVisible(false)}
              className="absolute top-5 right-2 p-1"
            >
              <Ionicons name="close" size={18} color="#000"></Ionicons>
            </TouchableOpacity>
            <Text className="text-black mb-2">
              Offered price:
              <Text className="text-black font-normal"> {price}</Text>
            </Text>
            <TextInput
              className="border border-gray-300 rounded-lg p-3 mb-4 text-base"
              placeholder={`Minimum: ${jobData.jobDetails.startingPrice}`}
              keyboardType="numeric"
              value={price}
              onChangeText={(Text) => setPrice(formatNumber(Text))}
            />
            <TouchableOpacity className="bg-[#00A6FB] py-2 rounded-lg flex-row justify-center">
              <Text className="text-white font-semibold">
                Send Application Request
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}
