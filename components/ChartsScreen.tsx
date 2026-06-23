import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { Registro } from "./types/activity";
import { styles } from "./styles/watchStyles";

type Props = {
  pasos: number;
  registros: Registro[];
  onBack: () => void;
};

export default function ChartsScreen({ pasos, registros, onBack }: Props) {
  const dias = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"];

  const tiempoPorDia = (dia: string) => {
    return registros
      .filter((item) => item.diaRutina === dia)
      .reduce((total, item) => total + item.tiempo, 0);
  };

  const totalTiempo = registros.reduce((total, item) => total + item.tiempo, 0);
  const totalCalorias = registros.reduce((total, item) => total + (item.calorias || 0), 0);
  const maxTiempo = Math.max(...dias.map(tiempoPorDia), 1);

  const formatoMin = (segundos: number) => {
    return `${Math.floor(segundos / 60)} min`;
  };

  return (
    <>
      <Text style={styles.title}>Gráficas</Text>
      <Text style={styles.subtitle}>Resumen semanal</Text>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryText}>💪 Entrenamientos: {registros.length}</Text>
        <Text style={styles.summaryText}>⏱ Tiempo: {formatoMin(totalTiempo)}</Text>
        <Text style={styles.summaryText}>🔥 Calorías: {totalCalorias} kcal</Text>
        <Text style={styles.summaryText}>👣 Pasos: {pasos}</Text>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {dias.map((dia) => {
          const tiempo = tiempoPorDia(dia);
          const porcentaje = Math.max((tiempo / maxTiempo) * 100, tiempo > 0 ? 8 : 3);

          return (
            <View key={dia} style={styles.weekChartItem}>
              <Text style={styles.weekDay}>{dia}</Text>

              <View style={styles.weekBarBackground}>
                <View style={[styles.weekBarFill, { width: `${porcentaje}%` }]} />
              </View>

              <Text style={styles.weekTime}>{formatoMin(tiempo)}</Text>
            </View>
          );
        })}
      </ScrollView>
    </>
  );
}