import "@/global.css";
import { Link } from "expo-router";
import { styled } from "nativewind";
import React from "react";
import { Text } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
const SafeAreaView = styled(RNSafeAreaView);

export default function Page() {
  return (
    <SafeAreaView className="flex-1 bg-background p-5 justify-center items-center">
      <Text className="text-green-500 text-xl">Welcome to React Native</Text>
      <Link
        href={"/onBoarding"}
        className="bg-primary rounded-2xl mt-4 px-4 py-2 text-white"
      >
        Go to OnBoarding
      </Link>

      <Link
        href={"/(auth)/sign-in"}
        className="bg-primary rounded-2xl mt-4   px-4 py-2 text-white"
      >
        Go to Sign In
      </Link>
      <Link
        href={"/(auth)/sign-up"}
        className="bg-primary rounded-2xl mt-4  px-4 py-2 text-white"
      >
        Go to Sign Up
      </Link>

      <Link
        href={{
          pathname: "/Subscriptions/[id]",
          params: { id: "spotify" },
        }}
      >
        Spotify Subscription
      </Link>
      <Link
        href={{
          pathname: "/Subscriptions/[id]",
          params: { id: "claude" },
        }}
      >
        Claude Max Subscriptions
      </Link>
    </SafeAreaView>
  );
}
