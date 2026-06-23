import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { styles } from "./styles/watchStyles";

type Props = {
  metaPasos: number;
  onChangeGoal: (meta: number) => void;
  onBack: () => void;
};

export default function GoalScreen({ metaPasos, onChangeGoal, onBack }: Props) {
  const metas = [5000, 10000, 15000, 20000];

  return (
    <>
      <Text style={styles.title}>Meta diaria</Text>
      <Text style={styles.subtitle}>Selecciona tu objetivo</Text>

      <View style={styles.goalBox}>
        {metas.map((meta) => (
          <TouchableOpacity
            key={meta}
            style={[
              styles.goalButton,
              metaPasos === meta && styles.goalActive,
            ]}
            onPress={() => onChangeGoal(meta)}
          >
            <Text style={styles.buttonText}>{meta} pasos</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <Text style={styles.buttonText}>Regresar</Text>
      </TouchableOpacity>
    </>
  );
}