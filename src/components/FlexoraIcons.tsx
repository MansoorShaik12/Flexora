import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface IconProps {
  name: string;
  size?: number;
  color?: string;
}

export const FlexoraIcon: React.FC<IconProps> = ({
  name,
  size = 20,
  color = "#D4AF37",
}) => {
  switch (name) {
    case "flame":
      return (
        <Text style={{ fontSize: size, color: color || "#D4AF37" }}>🔥</Text>
      );
    case "bell":
      return (
        <Text style={{ fontSize: size, color }}>🔔</Text>
      );
    case "gear":
      return (
        <Text style={{ fontSize: size, color }}>⚙️</Text>
      );
    case "key":
      return (
        <Text style={{ fontSize: size, color: color || "#D4AF37" }}>🔑</Text>
      );
    case "eye":
      return (
        <Text style={{ fontSize: size, color }}>👁️</Text>
      );
    case "eye-off":
      return (
        <Text style={{ fontSize: size, color }}>🙈</Text>
      );
    case "water-drop":
      return (
        <Text style={{ fontSize: size, color: "#D4AF37" }}>💧</Text>
      );
    case "camera":
      return (
        <Text style={{ fontSize: size, color }}>📷</Text>
      );
    case "play":
      return (
        <Text style={{ fontSize: size, color }}>▶️</Text>
      );
    case "send":
      return (
        <Text style={{ fontSize: size, color: "#000000" }}>➔</Text>
      );
    case "dashboard":
      return (
        <Text style={{ fontSize: size, color }}>📊</Text>
      );
    case "calendar":
      return (
        <Text style={{ fontSize: size, color }}>📅</Text>
      );
    case "progress":
    case "nutrition":
      return (
        <Text style={{ fontSize: size, color }}>📈</Text>
      );
    case "dumbbell":
      return (
        <Text style={{ fontSize: size, color }}>🏋️</Text>
      );
    case "user":
      return (
        <Text style={{ fontSize: size, color }}>👤</Text>
      );
    case "shield":
      return (
        <Text style={{ fontSize: size, color }}>🛡️</Text>
      );
    case "check":
      return (
        <Text style={{ fontSize: size, color: "#D4AF37" }}>✓</Text>
      );
    case "arrow-up":
      return (
        <Text style={{ fontSize: size, fontStyle: "italic", color: "#D4AF37" }}>▲</Text>
      );
    case "arrow-down":
      return (
        <Text style={{ fontSize: size, fontStyle: "italic", color: "#C5A059" }}>▼</Text>
      );
    case "credit-card":
    case "card":
      return (
        <Text style={{ fontSize: size, color }}>💳</Text>
      );
    case "receipt":
      return (
        <Text style={{ fontSize: size, color }}>📄</Text>
      );
    case "plus":
      return (
        <Text style={{ fontSize: size, color }}>+</Text>
      );
    default:
      return (
        <Text style={{ fontSize: size, color }}>•</Text>
      );
  }
};
