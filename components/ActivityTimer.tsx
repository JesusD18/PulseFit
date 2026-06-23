import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { Actividad } from "../components/types/activity";
import { styles } from "../components/styles/watchStyles";

type Props = {
  actividad: Actividad | null;
  segundos: number;
  onSave: () => void;
  onCancel: () => void;
};

export default function ActivityTimer({
  actividad,
  segundos,
  onSave,
  onCancel,
}: Props) {
  const formatoTiempo = (totalSegundos: number) => {
    const minutos = Math.floor(totalSegundos / 60);
    const seg = totalSegundos % 60;
    return `${minutos}:${seg < 10 ? "0" : ""}${seg}`;
  };

  return (
    <>
      <Text style={styles.title}>{actividad}</Text>
      <Text style={styles.subtitle}>Actividad en proceso</Text>

      <View style={styles.timerCircle}>
        <Text style={styles.timerText}>{formatoTiempo(segundos)}</Text>
        <Text style={styles.timerLabel}>tiempo</Text>
      </View>

      <TouchableOpacity style={styles.saveButton} onPress={onSave}>
        <Text style={styles.buttonText}>💾 Guardar</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
        <Text style={styles.buttonText}>Cancelar</Text>
      </TouchableOpacity>
    </>
  );
}