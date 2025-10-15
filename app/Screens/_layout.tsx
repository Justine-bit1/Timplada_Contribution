import React from "react";
import { Tabs } from "expo-router";
import { Image } from "react-native";

const _layout = () => {
  return (
    <Tabs>
      <Tabs.Screen name="Home" options={{ headerShown: false }} />
      <Tabs.Screen name="Jobs" options={{ headerShown: false }} />
      <Tabs.Screen
        name="Settings"
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <Image
              source={require("../../assets/images/Settings_navBar_Icon.jpg")}
              style={{
                width: 25,
                height: 25,
                tintColor: focused ? "#00A8E8" : "#696969",
              }}
            />
          ),
        }}
      />
    </Tabs>
  );
};

export default _layout;
