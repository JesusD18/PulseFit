import React, { useEffect, useState } from "react";
import { Alert, Text, TouchableOpacity, View } from "react-native";
import { styles } from "./styles/watchStyles";

type Props = {
  onBack: () => void;
};

export default function SleepScreen({ onBack }: Props) {
  const [durmiendo, setDurmiendo] = useState(false);
  const [segundos, setSegundos] = useState(0);
  const [horasDormidas, setHorasDormidas] = useState(0);

  useEffect(() => {
    let intervalo: ReturnType<typeof setInterval>;

    if (durmiendo) {
      intervalo = setInterval(() => {
        setSegundos((valor) => valor + 1);
      }, 1000);
    }

    return () => clearInterval(intervalo);
  }, [durmiendo]);

  const formatoTiempo = (total: number) => {
    const horas = Math.floor(total / 3600);
    const minutos = Math.floor((total % 3600) / 60);
    const seg = total % 60;

    return `${horas}:${minutos < 10 ? "0" : ""}${minutos}:${
      seg < 10 ? "0" : ""
    }${seg}`;
  };

  const iniciarSueno = () => {
    setSegundos(0);
    setHorasDormidas(0);
    setDurmiendo(true);
  };

  const detenerSueno = () => {
    setDurmiendo(false);

    const horas = Number((segundos / 3600).toFixed(2));
    setHorasDormidas(horas);

    Alert.alert("Sueño guardado", `Dormiste ${horas} horas.`);
  };

  let calidad = "Sin registro";
  let recomendacion = "Inicia el seguimiento para registrar tu descanso.";

  if (horasDormidas > 0 && horasDormidas < 6) {
    calidad = "Baja";
    recomendacion = "Intenta dormir más tiempo para mejorar tu recuperación.";
  } else if (horasDormidas >= 6 && horasDormidas < 8) {
    calidad = "Buena";
    recomendacion = "Buen descanso, intenta llegar a 8 horas.";
  } else if (horasDormidas >= 8) {
    calidad = "Excelente";
    recomendacion = "Excelente descanso. Tu cuerpo se recuperó muy bien.";
  }

  return (
    <>
      <Text style={styles.title}>Sueño</Text>
      <Text style={styles.subtitle}>Seguimiento nocturno</Text>

      <View style={styles.sleepCard}>
        <Text style={styles.sleepIcon}>🌙</Text>

        <Text style={styles.sleepHours}>
          {durmiendo ? formatoTiempo(segundos) : `${horasDormidas} h`}
        </Text>

        <Text style={styles.sleepText}>
          {durmiendo ? "Registrando sueño" : "Horas dormidas"}
        </Text>

        <Text style={styles.sleepQuality}>Calidad: {calidad}</Text>
      </View>

      <View style={styles.sleepTipBox}>
        <Text style={styles.sleepTipText}>{recomendacion}</Text>
      </View>

      {!durmiendo ? (
        <TouchableOpacity style={styles.saveButton} onPress={iniciarSueno}>
          <Text style={styles.buttonText}>Iniciar sueño</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={styles.cancelButton} onPress={detenerSueno}>
          <Text style={styles.buttonText}>Detener sueño</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <Text style={styles.buttonText}>Regresar</Text>
      </TouchableOpacity>
    </>
  );
}