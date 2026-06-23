import React, { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { styles } from "./styles/watchStyles";

const rutina = [
  {
    dia: "Lunes",
    grupo: "Pecho y Tríceps",
    tiempo: "60 min",
    ejercicios: [
      "Press de banca – 4x8-12",
      "Press inclinado – 3x10-12",
      "Aperturas – 3x12",
      "Fondos – 3x10",
      "Tríceps en polea – 3x12",
      "Press francés – 3x10",
    ],
  },
  {
    dia: "Martes",
    grupo: "Espalda y Bíceps",
    tiempo: "65 min",
    ejercicios: [
      "Dominadas – 4x8-12",
      "Remo con barra – 4x8-12",
      "Remo en máquina – 3x10",
      "Peso muerto – 3x6-8",
      "Curl con barra – 3x10",
      "Curl martillo – 3x12",
    ],
  },
  {
    dia: "Miércoles",
    grupo: "Pierna",
    tiempo: "70 min",
    ejercicios: [
      "Sentadilla – 4x8-12",
      "Prensa – 4x10",
      "Peso muerto rumano – 3x10",
      "Curl femoral – 3x12",
      "Extensión cuádriceps – 3x12",
      "Pantorrillas – 4x15-20",
    ],
  },
  {
    dia: "Jueves",
    grupo: "Hombro y Abdomen",
    tiempo: "55 min",
    ejercicios: [
      "Press militar – 4x8-12",
      "Elevaciones laterales – 3x12",
      "Elevaciones frontales – 3x12",
      "Pájaros – 3x12",
      "Trapecio – 3x15",
      "Plancha – 3x45 seg",
      "Crunch – 3x20",
    ],
  },
  {
    dia: "Viernes",
    grupo: "Pierna y Cardio",
    tiempo: "75 min",
    ejercicios: [
      "Sentadilla búlgara – 3x10",
      "Hip thrust – 4x10",
      "Prensa – 3x12",
      "Curl femoral – 3x12",
      "Pantorrillas – 4x20",
      "Cardio – 20-30 min",
    ],
  },
];

type Props = {
  segundos: number;
  enProceso: boolean;
  onStart: (dia: string, grupo: string) => void;
  onStop: () => void;
};

export default function ExerciseRoutineScreen({
  segundos,
  enProceso,
  onStart,
  onStop,
}: Props) {
  const [diaSeleccionado, setDiaSeleccionado] = useState<any>(null);

  const formatoTiempo = (total: number) => {
    const min = Math.floor(total / 60);
    const seg = total % 60;
    return `${min}:${seg < 10 ? "0" : ""}${seg}`;
  };

  if (enProceso && diaSeleccionado) {
    return (
      <>
        <Text style={styles.title}>Rutina activa</Text>
        <Text style={styles.subtitle}>
          {diaSeleccionado.dia} - {diaSeleccionado.grupo}
        </Text>

        <View style={styles.timeBadge}>
          <Text style={styles.timeBadgeText}>
            Tiempo: {formatoTiempo(segundos)}
          </Text>
        </View>

        <ScrollView
          style={styles.routineScroll}
          showsVerticalScrollIndicator={false}
        >
          {diaSeleccionado.ejercicios.map((ejercicio: string, index: number) => (
            <View key={index} style={styles.exerciseItem}>
              <Text style={styles.exerciseNumber}>{index + 1}</Text>
              <Text style={styles.exerciseText}>{ejercicio}</Text>
            </View>
          ))}
        </ScrollView>

        <TouchableOpacity style={styles.cancelButton} onPress={onStop}>
          <Text style={styles.buttonText}>Detener y guardar</Text>
        </TouchableOpacity>
      </>
    );
  }

  if (diaSeleccionado) {
    return (
      <>
        <Text style={styles.title}>{diaSeleccionado.dia}</Text>
        <Text style={styles.subtitle}>{diaSeleccionado.grupo}</Text>

        <View style={styles.timeBadge}>
          <Text style={styles.timeBadgeText}>
            Tiempo estimado: {diaSeleccionado.tiempo}
          </Text>
        </View>

        <ScrollView
          style={styles.routineScroll}
          showsVerticalScrollIndicator={false}
        >
          {diaSeleccionado.ejercicios.map((ejercicio: string, index: number) => (
            <View key={index} style={styles.exerciseItem}>
              <Text style={styles.exerciseNumber}>{index + 1}</Text>
              <Text style={styles.exerciseText}>{ejercicio}</Text>
            </View>
          ))}
        </ScrollView>

        <TouchableOpacity
        style={styles.saveButton}
        onPress={() => onStart(diaSeleccionado.dia, diaSeleccionado.grupo)}
        >
        <Text style={styles.buttonText}>Iniciar rutina</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => setDiaSeleccionado(null)}
        >
          <Text style={styles.buttonText}>Volver</Text>
        </TouchableOpacity>
      </>
    );
  }

  return (
    <>
      <Text style={styles.title}>Rutina Gym</Text>
      <Text style={styles.subtitle}>Selecciona un día</Text>

      <ScrollView
        style={styles.routineScroll}
        showsVerticalScrollIndicator={false}
      >
        {rutina.map((item) => (
          <TouchableOpacity
            key={item.dia}
            style={styles.dayCard}
            onPress={() => setDiaSeleccionado(item)}
          >
            <Text style={styles.dayTitle}>{item.dia}</Text>
            <Text style={styles.daySubtitle}>{item.grupo}</Text>
            <Text style={styles.dayTime}>⏱ {item.tiempo}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </>
  );
}