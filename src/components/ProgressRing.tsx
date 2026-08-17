import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface ProgressRingProps {
  label: string;
  value: string;
  target: string;
  color: string;
  percentage: number; // 0 to 100
}

export const ProgressRing: React.FC<ProgressRingProps> = ({
  label,
  value,
  target,
  color,
  percentage,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.ringOuter}>
        {/* Outer background circle */}
        <View style={[styles.circleBg, { borderColor: color + "33" }]} />
        {/* Active progress indicator ring simulation */}
        <View
          style={[
            styles.circleActive,
            {
              borderColor: color,
              borderTopColor: percentage > 25 ? color : "transparent",
              borderRightColor: percentage > 50 ? color : "transparent",
              borderBottomColor: percentage > 75 ? color : "transparent",
              borderLeftColor: color,
            },
          ]}
        />
        <View style={styles.centerContent}>
          <Text style={[styles.valueText, { color }]}>{value}</Text>
          <Text style={styles.targetText}>{target}</Text>
        </View>
      </View>
      <Text style={styles.labelText}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginVertical: 4,
  },
  ringOuter: {
    width: 68,
    height: 68,
    borderRadius: 34,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  circleBg: {
    position: "absolute",
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 5,
  },
  circleActive: {
    position: "absolute",
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 5,
    transform: [{ rotate: "-45deg" }],
  },
  centerContent: {
    alignItems: "center",
  },
  valueText: {
    fontSize: 11,
    fontWeight: "700",
  },
  targetText: {
    fontSize: 9,
    color: "#C5BFB0",
  },
  labelText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#C5BFB0",
    marginTop: 4,
    textTransform: "uppercase",
  },
});
