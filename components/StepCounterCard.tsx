import React from "react";
import { Text, View } from "react-native";
import { styles } from "./styles/watchStyles";

type Props = {
  pasos: number;
  estadoSensor: string;
  calorias: number;
  metaPasos: number;
  progresoMeta: number;
  ritmoCardiaco: number;
};

export default function StepCounterCard({
  pasos,
  estadoSensor,
  calorias,
  metaPasos,
  progresoMeta,
  ritmoCardiaco,
}: Props) {
  return (
    <View style={styles.dashboardGrid}>
      <View style={styles.dashboardCard}>
        <Text style={styles.dashboardIcon}>❤️</Text>
        <Text style={styles.dashboardNumber}>{ritmoCardiaco}</Text>
        <Text style={styles.dashboardLabel}>BPM</Text>
      </View>

      <View style={styles.dashboardCard}>
        <Text style={styles.dashboardIcon}>👣</Text>
        <Text style={styles.dashboardNumber}>{pasos}</Text>
        <Text style={styles.dashboardLabel}>Pasos</Text>
      </View>

      <View style={styles.dashboardCard}>
        <Text style={styles.dashboardIcon}>🔥</Text>
        <Text style={styles.dashboardNumber}>{calorias}</Text>
        <Text style={styles.dashboardLabel}>Kcal</Text>
      </View>

      <View style={styles.dashboardCard}>
        <Text style={styles.dashboardIcon}>🎯</Text>
        <Text style={styles.dashboardNumber}>{Math.round(progresoMeta)}%</Text>
        <Text style={styles.dashboardLabel}>
          {pasos}/{metaPasos}
        </Text>
      </View>

      <Text style={styles.sensorText}>Sensor: {estadoSensor}</Text>
    </View>
  );
}