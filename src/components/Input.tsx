import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Eye, EyeOff } from "react-native-feather";

type InputProps = {
  label?: string;
  placeholder?: string;
  type?: "text" | "email" | "number";
  password?: boolean;
  value: string;
  onChangeText: (text: string) => void;
  error?: boolean;
  disabled?: boolean;
};

export default function Input({
  label,
  placeholder,
  type = "text",
  password = false,
  value,
  onChangeText,
  error,
  disabled = false,
}: InputProps) {
  const [secure, setSecure] = useState(password);

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}

      <View
        style={[
          styles.inputWrapper,
          error ? styles.inputBorderError : styles.inputBorder,
          disabled && styles.disabledWrapper,
        ]}
      >
        <TextInput
          style={[
            styles.input,
            disabled && styles.disabledInput,
          ]}
          placeholder={placeholder}
          placeholderTextColor={"#ACB5BB"}
          secureTextEntry={secure}
          value={value}
          onChangeText={onChangeText}
          editable={!disabled}
          keyboardType={
            type === "email"
              ? "email-address"
              : type === "number"
              ? "numeric"
              : "default"
          }
        />

        {password && (
          <TouchableOpacity
            onPress={() => setSecure(!secure)}
            disabled={disabled}
          >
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

  inputBorderError: {
    borderColor: "red",
  },

  input: {
    flex: 1,
    height: 45,
    color: "#6C7278",
  },

  disabledWrapper: {
    backgroundColor: "#F3F4F6",
    borderColor: "#E5E7EB",
  },

  disabledInput: {
    color: "#9CA3AF",
  },
});