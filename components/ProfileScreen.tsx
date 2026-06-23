import React from "react";
import { Alert, ScrollView, Text, TouchableOpacity, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Registro } from "./types/activity";
import { styles } from "./styles/watchStyles";
import { exportarHistorial } from "./utils/exportHistory";

type Props = {
  pasos: number;
  registros: Registro[];
  calorias: number;
  onBack: () => void;
  onReset: () => void;
  onOpenGoals: () => void;
  onOpenCharts: () => void;
  onOpenSleep: () => void;
};

export default function ProfileScreen({
  pasos,
  registros,
  calorias,
  onBack,
  onReset,
  onOpenGoals,
  onOpenCharts,
  onOpenSleep,
}: Props) {
  const totalTiempo = registros.reduce((sum, item) => sum + item.tiempo, 0);
  const totalMin = Math.floor(totalTiempo / 60);

  const totalCalorias = registros.reduce(
    (sum, item) => sum + (item.calorias || 0),
    0
  );

  let nivel = "Principiante";
  if (registros.length >= 3) nivel = "Activo";
  if (registros.length >= 7) nivel = "Fitness";
  if (registros.length >= 12) nivel = "Atleta";

  const reiniciarDatos = () => {
    Alert.alert("Reiniciar datos", "¿Seguro que quieres borrar todo?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Borrar",
        style: "destructive",
        onPress: async () => {
          await AsyncStorage.clear();
          onReset();
        },
      },
    ]);
  };

  return (
    <>
      <Text style={styles.title}>Perfil</Text>
      <Text style={styles.subtitle}>Centro de salud</Text>

      <ScrollView style={styles.profileScroll} showsVerticalScrollIndicator={false}>
        <View style={styles.profileCard}>
          <Text style={styles.profileIcon}>👤</Text>
          <Text style={styles.profileName}>Usuario Smart</Text>
          <Text style={styles.profileLevel}>Nivel: {nivel}</Text>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryText}>📈 Estadísticas</Text>
          <Text style={styles.summaryText}>👣 Pasos: {pasos}</Text>
          <Text style={styles.summaryText}>🔥 Calorías actuales: {calorias}</Text>
          <Text style={styles.summaryText}>🔥 Calorías historial: {totalCalorias}</Text>
          <Text style={styles.summaryText}>💪 Actividades: {registros.length}</Text>
          <Text style={styles.summaryText}>⏱ Tiempo total: {totalMin} min</Text>
        </View>

        <TouchableOpacity style={styles.goalButton} onPress={onOpenCharts}>
          <Text style={styles.buttonText}>📊 Ver gráficas</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.goalButton} onPress={onOpenGoals}>
          <Text style={styles.buttonText}>🎯 Cambiar meta</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.goalButton} onPress={onOpenSleep}>
          <Text style={styles.buttonText}>🌙 Seguimiento sueño</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.saveButton}
          onPress={() => exportarHistorial(registros)}
        >
          <Text style={styles.buttonText}>📄 Exportar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cancelButton} onPress={reiniciarDatos}>
          <Text style={styles.buttonText}>🗑 Reiniciar</Text>
        </TouchableOpacity>
      </ScrollView>
    </>
  );
}