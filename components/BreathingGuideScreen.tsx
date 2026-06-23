import React, { useEffect, useRef, useState } from "react";
import { Animated, Text, TouchableOpacity, View } from "react-native";
import * as Haptics from "expo-haptics";
import { styles } from "./styles/watchStyles";

type Props = {
  segundos: number;
  onSave: () => void;
  onCancel: () => void;
};

export default function BreathingGuideScreen({
  segundos,
  onSave,
  onCancel,
}: Props) {
  const scale = useRef(new Animated.Value(1)).current;
  const [fase, setFase] = useState("INHALA");

  useEffect(() => {
    let activo = true;

    const ciclo = () => {
      if (!activo) return;

      setFase("INHALA");
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

      Animated.timing(scale, {
        toValue: 1.25,
        duration: 4000,
        useNativeDriver: true,
      }).start(() => {
        if (!activo) return;

        setFase("MANTÉN");
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

        setTimeout(() => {
          if (!activo) return;

          setFase("EXHALA");
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);

          Animated.timing(scale, {
            toValue: 0.9,
            duration: 5000,
            useNativeDriver: true,
          }).start(() => {
            ciclo();
          });
        }, 3000);
      });
    };

    ciclo();

    return () => {
      activo = false;
    };
  }, []);

  const formatoTiempo = (total: number) => {
    const min = Math.floor(total / 60);
    const seg = total % 60;
    return `${min}:${seg < 10 ? "0" : ""}${seg}`;
  };

  return (
    <>
      <Text style={styles.title}>Respiración</Text>
      <Text style={styles.subtitle}>Guía de relajación</Text>

      <View style={styles.breathContainer}>
        <Animated.View
          style={[
            styles.breathCircle,
            {
              transform: [{ scale }],
            },
          ]}
        >
          <Text style={styles.breathText}>{fase}</Text>
        </Animated.View>
      </View>

      <Text style={styles.breathTimer}>{formatoTiempo(segundos)}</Text>

      <TouchableOpacity style={styles.cancelButton} onPress={onSave}>
        <Text style={styles.buttonText}>Finalizar</Text>
      </TouchableOpacity>
    </>
  );
}