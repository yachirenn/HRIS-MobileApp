import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { Eye, EyeOff } from "react-native-feather";

type InputProps = {
  label?: string;
  placeholder?: string;
  type?: "text" | "email" | "number";
  password?: boolean;
  value: string;
  onChangeText: (text: string) => void;
  error?: boolean;
};

export default function Input({
  label,
  placeholder,
  type = "text",
  password = false,
  value,
  onChangeText,
  error,
}: InputProps) {
  const [secure, setSecure] = useState(password);

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}

      <View style={[styles.inputWrapper, error ? styles.inputBorderError : styles.inputBorder]}>
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={"#ACB5BB"}
          secureTextEntry={secure}
          value={value}
          onChangeText={onChangeText}
          keyboardType={
            type === "email"
              ? "email-address"
              : type === "number"
              ? "numeric"
              : "default"
          }
        />

        {password && (
          <TouchableOpacity onPress={() => setSecure(!secure)}>
            {secure ? (
              <EyeOff stroke="#666" width={16} height={16} />
            ) : (
              <Eye stroke="#666" width={16} height={16} />
            )}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 8,
  },
  label: {
    marginBottom: 4,
    fontSize: 12,
    fontWeight: "500",
    color: "#6C7278",
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 10,
  },
  inputBorder: {
    borderColor: "#EDF1F3",
  },
  input: {
    flex: 1,
    height: 45,
    color: "#6C7278",
  },
  inputBorderError: {
    borderColor: "red",
  },
});