import { Link } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const SignUp = () => {
  return (
    <View>
      <Text>SignUp</Text>
      <Link href="/(auth)/sign-up">Sign In</Link>
      <Link href={"/"}>Go to Home Page</Link>
    </View>
  );
};

export default SignUp;
