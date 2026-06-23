import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { Registro } from "./types/activity";
import { styles } from "./styles/watchStyles";

type Props = {
  registros: Registro[];
  pasos: number;
  onBack: () => void;
};

export default function InfoScreen({ registros, pasos, onBack }: Props) {
  const formatoTiempo = (totalSegundos: number) => {
    const minutos = Math.floor(totalSegundos / 60);
    const seg = totalSegundos % 60;
    return `${minutos}:${seg < 10 ? "0" : ""}${seg}`;
  };

  return (
    <>
      <Text style={styles.title}>Información</Text>
      <Text style={styles.subtitle}>Historial y logros</Text>

      <View style={styles.infoSteps}>
        <Text style={styles.infoStepsText}>Pasos actuales: {pasos}</Text>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.achievementsBox}>
          <Text style={styles.achievementTitle}>Logros</Text>

          <Text style={styles.achievementText}>
            {registros.length >= 1
              ? "🏅 Primer entrenamiento"
              : "🔒 Primer entrenamiento"}
          </Text>

          <Text style={styles.achievementText}>
            {pasos >= 1000 ? "🔥 1000 pasos" : "🔒 1000 pasos"}
          </Text>

          <Text style={styles.achievementText}>
            {registros.length >= 5 ? "💪 5 actividades" : "🔒 5 actividades"}
          </Text>

          <Text style={styles.achievementText}>
            {pasos >= 10000 ? "👑 Meta diaria alcanzada" : "🔒 Meta diaria"}
          </Text>
        </View>

        {registros.length === 0 ? (
          <Text style={styles.empty}>No hay actividades guardadas.</Text>
        ) : (
          registros.map((item) => (
            <View key={item.id} style={styles.recordCard}>
              <Text style={styles.recordTitle}>
                {item.diaRutina
                  ? `${item.diaRutina} - ${item.grupoRutina}`
                  : item.actividad}
              </Text>

              <Text style={styles.recordText}>
                Tiempo: {formatoTiempo(item.tiempo)}
              </Text>

              <Text style={styles.recordText}>Fecha: {item.fecha}</Text>

              {item.calorias !== undefined && (
                <Text style={styles.recordText}>
                  Calorías: {item.calorias} kcal
                </Text>
              )}

              {item.pasos !== undefined && (
                <Text style={styles.recordText}>
                  Pasos registrados: {item.pasos}
                </Text>
              )}
            </View>
          ))
        )}
      </ScrollView>
    </>
  );
}