import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  LayoutAnimation,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

// Privacy Policy Data
const privacyData = [
  {
    id: "1",
    title: "Introduction",
    content:
      "Timplada (“we”, “our”, or “us”) values your privacy and is committed to safeguarding your personal information. This Privacy Policy explains the manner in which we collect, use, disclose, and protect information provided by users who access or use our mobile application and services for posting or applying to employment opportunities.",
  },
  {
    id: "2",
    title: "Compliance",
    content:
      "This application operates in full compliance with the Data Privacy Act of 2012 (Republic Act No. 10173) of the Philippines.",
  },
  {
    id: "3",
    title: "1. Information We Collect",
    content: `We may collect personal information that you voluntarily provide, including but not limited to:
• Full name
• Email address
• Contact number
• Profile photograph (optional)
• Location information
• Resume or employment history
• Job preferences or postings
We may also automatically collect certain data when you use the application, such as:
• Device specifications and configuration
• Application activity and usage logs
• IP address and approximate location`,
  },
  {
    id: "4",
    title: "2. Use of Information",
    content: `We utilize the information collected to:
• Create, manage, and maintain your user account.
• Facilitate matching between job seekers and employers.
• Display job listings and applicant profiles.
• Send notifications, confirmations, and relevant updates.
• Enhance and personalize the user experience within the application.
• Ensure the security and integrity of the application and prevent fraudulent activity.`,
  },
  {
    id: "5",
    title: "3. Sharing of Information",
    content: `We may share your information in the following circumstances:
•  With employers: Your profile and resume may be shared with potential employers when you apply for a position.
• With applicants: Contact or company information may be disclosed to potential applicants when you post a job.
• With service providers: Information may be shared with third-party service providers for hosting, analytics, or maintenance purposes.
• As required by law: To comply with legal obligations or governmental requests.
We do not sell, rent, or trade your personal information to third parties for marketing purposes.`,
  },
  {
    id: "6",
    title: "4. Data Security",
    content: `We implement appropriate technical and organizational measures, including encryption and secure connections (HTTPS), to protect your personal information. However, no security system is infallible, and we cannot guarantee absolute protection against unauthorized access, disclosure, or loss.`,
  },
  {
    id: "7",
    title: "5. Your Rights",
    content: `As a user, you have the following rights regarding your personal data:
• Access and correct your account information.
• Request the deletion of your personal data.
• Withdraw consent to data processing (subject to the limitations necessary for the provision of certain services).`,
  },
  {
    id: "8",
    title: "6. Data Retention",
    content:
      "We retain personal information only for as long as necessary to fulfill the purposes outlined in this Privacy Policy or as required by law. Upon expiration of this period, data will be securely deleted or anonymized.",
  },
  {
    id: "9",
    title: "7. Updates to This Policy",
    content:
      "We may amend this Privacy Policy periodically. Any changes will be published within the application and will take effect immediately upon posting. Users are encouraged to review this policy regularly.",
  },
  {
    id: "10",
    title: "8. Contact Information",
    content:
      "For any questions, concerns, or inquiries regarding this Privacy Policy or our data practices, please contact us at:\n📧 qjmilalamoro@tip.edu.ph\n📍 Manila, Philippines",
  },
  {
    id: "11",
    title: "Effective Date",
    content: "This Privacy Policy is effective as of October 11, 2025.",
  },
];

const PrivacyPolicy: React.FC = () => {
  const [expandedSubItem, setExpandedSubItem] = useState<string | null>(null);

  const alwaysVisible = privacyData.filter((item) =>
    ["1", "2", "11"].includes(item.id)
  );
  const expandableItems = privacyData.filter(
    (item) => !["1", "2", "11"].includes(item.id)
  );

  const toggleSubItem = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedSubItem(expandedSubItem === id ? null : id);
  };

  const renderPrivacyItem = ({ item }: { item: (typeof privacyData)[0] }) => (
    <View className="mb-2">
      <TouchableOpacity
        onPress={() => toggleSubItem(item.id)}
        className="flex-row justify-between items-center bg-gray-200 py-2 px-3 rounded"
      >
        <Text className="text-gray-800 text-xl">{item.title}</Text>
        <MaterialIcons
          name={
            expandedSubItem === item.id
              ? "keyboard-arrow-up"
              : "keyboard-arrow-down"
          }
          size={20}
          color="#555"
        />
      </TouchableOpacity>

      {expandedSubItem === item.id && (
        <View className="bg-white rounded shadow-sm">
          <Text
            className="text-gray-800 leading-9 text-justify mx-4"
            style={{ fontSize: 15 }}
          >
            {item.content}
          </Text>
        </View>
      )}
    </View>
  );

  return (
    <View className="px-4 pt-3 bg-white">
      {alwaysVisible.map((item) => (
        <View key={item.id} className="mb-2">
          <Text className="flex font-bold color-black text-center mb-3 text-xl">
            {item.title}
          </Text>
          <Text
            className="flex text-gray-800 leading-9 text-justify"
            style={{ fontSize: 15 }}
          >
            {item.content}
          </Text>
        </View>
      ))}

      <FlatList
        data={expandableItems}
        renderItem={renderPrivacyItem}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        contentContainerStyle={{ paddingTop: 5 }}
      />
    </View>
  );
};

export default PrivacyPolicy;
