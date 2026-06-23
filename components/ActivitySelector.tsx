import React from "react";
import { Text, TouchableOpacity } from "react-native";
import { Actividad } from "../components/types/activity";
import { styles } from "../components/styles/watchStyles";

type Props = {
  onSelect: (actividad: Actividad) => void;
  onBack: () => void;
};

export default function ActivitySelector({ onSelect, onBack }: Props) {
  return (
    <>
      <Text style={styles.title}>Actividades</Text>
      <Text style={styles.subtitle}>Selecciona una opción</Text>

      <TouchableOpacity
        style={styles.activityButton}
        onPress={() => onSelect("Ejercicio")}
      >
        <Text style={styles.activityIcon}>🏋️</Text>
        <Text style={styles.buttonText}>Ejercicio</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.activityButton}
        onPress={() => onSelect("Respiración")}
      >
        <Text style={styles.activityIcon}>🧘</Text>
        <Text style={styles.buttonText}>Respiración</Text>
      </TouchableOpacity>

    </>
  );
}