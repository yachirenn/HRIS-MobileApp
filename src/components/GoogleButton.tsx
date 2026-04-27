
import React, { useRef } from "react";
import {
  Text,
  StyleSheet,
  Animated,
  Pressable,
  View,
  Image,
} from "react-native";

type Props = {
  onPress: () => void;
};

export default function GoogleButton({ onPress }: Props) {
  const scale = useRef(new Animated.Value(1)).current;

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => {
        Animated.spring(scale, {
          toValue: 0.97,
          useNativeDriver: true,
        }).start();
      }}
      onPressOut={() => {
        Animated.spring(scale, {
          toValue: 1,
          useNativeDriver: true,
        }).start();
      }}
    >
      <Animated.View style={[styles.container, { transform: [{ scale }] }]}>
        <Image
          source={{
            uri: "https://developers.google.com/identity/images/g-logo.png",
          }}
          style={styles.icon}
        />
        <Text style={styles.text}>Lanjutkan dengan Google</Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 52,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    backgroundColor: "#fff",
  },
  icon: {
    width: 20,
    height: 20,
  },
  text: {
    fontSize: 14,
    fontWeight: "500",
    color: "#111",
  },
});