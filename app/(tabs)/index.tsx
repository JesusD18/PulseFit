import React, { useEffect, useState } from "react";
import {
  Alert,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Accelerometer } from "expo-sensors";
import AsyncStorage from "@react-native-async-storage/async-storage";

import StepCounterCard from "../../components/StepCounterCard";
import ActivitySelector from "../../components/ActivitySelector";
import ActivityTimer from "../../components/ActivityTimer";
import InfoScreen from "../../components/InfoScreen";
import ChartsScreen from "../../components/ChartsScreen";
import ExerciseRoutineScreen from "../../components/ExerciseRoutineScreen";
import BreathingGuideScreen from "../../components/BreathingGuideScreen";
import ProfileScreen from "../../components/ProfileScreen";
import GoalScreen from "../../components/GoalScreen";
import SleepScreen from "../../components/SleepScreen";

import { Actividad, Registro } from "../../components/types/activity";
import { styles } from "../../components/styles/watchStyles";

export default function HomeScreen() {
  const [pantalla, setPantalla] = useState<
    | "inicio"
    | "actividades"
    | "actividad"
    | "informacion"
    | "graficas"
    | "rutina"
    | "respiracion"
    | "perfil"
    | "meta"
    | "sueno"
  >("inicio");

  const [pasos, setPasos] = useState(0);
  const [metaPasos, setMetaPasos] = useState(10000);
  const [estadoSensor, setEstadoSensor] = useState("Verificando...");
  const [actividadSeleccionada, setActividadSeleccionada] =
    useState<Actividad | null>(null);

  const [segundos, setSegundos] = useState(0);
  const [enProceso, setEnProceso] = useState(false);
  const [registros, setRegistros] = useState<Registro[]>([]);
  const [ritmoCardiaco, setRitmoCardiaco] = useState(72);

  const [rutinaActual, setRutinaActual] = useState<{
    dia: string;
    grupo: string;
  } | null>(null);

  const calorias = Math.round(pasos * 0.04);
  const progresoMeta = Math.min((pasos / metaPasos) * 100, 100);

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const registrosGuardados = await AsyncStorage.getItem("registros");
        const pasosGuardados = await AsyncStorage.getItem("pasos");
        const metaGuardada = await AsyncStorage.getItem("metaPasos");

        if (registrosGuardados) setRegistros(JSON.parse(registrosGuardados));
        if (pasosGuardados) setPasos(Number(pasosGuardados));
        if (metaGuardada) setMetaPasos(Number(metaGuardada));
      } catch (error) {
        console.log("Error cargando datos:", error);
      }
    };

    cargarDatos();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem("registros", JSON.stringify(registros));
  }, [registros]);

  useEffect(() => {
    AsyncStorage.setItem("pasos", pasos.toString());
  }, [pasos]);

  useEffect(() => {
    AsyncStorage.setItem("metaPasos", metaPasos.toString());
  }, [metaPasos]);

  useEffect(() => {
    const intervalo = setInterval(() => {
      if (enProceso && actividadSeleccionada === "Ejercicio") {
        setRitmoCardiaco(Math.floor(Math.random() * (125 - 95 + 1)) + 95);
      } else if (enProceso && actividadSeleccionada === "Respiración") {
        setRitmoCardiaco(Math.floor(Math.random() * (75 - 60 + 1)) + 60);
      } else {
        setRitmoCardiaco(Math.floor(Math.random() * (80 - 68 + 1)) + 68);
      }
    }, 2000);

    return () => clearInterval(intervalo);
  }, [enProceso, actividadSeleccionada]);

  useEffect(() => {
    let ultimoMovimiento = 0;

    setEstadoSensor("Acelerómetro activo");
    Accelerometer.setUpdateInterval(250);

    const subscription = Accelerometer.addListener(({ x, y, z }) => {
      const fuerza = Math.sqrt(x * x + y * y + z * z);
      const ahora = Date.now();

      if (fuerza > 1.15 && ahora - ultimoMovimiento > 450) {
        ultimoMovimiento = ahora;
        setPasos((valor) => valor + 1);
      }
    });

    return () => subscription.remove();
  }, []);

  useEffect(() => {
    let intervalo: ReturnType<typeof setInterval>;

    if (enProceso) {
      intervalo = setInterval(() => {
        setSegundos((valor) => valor + 1);
      }, 1000);
    }

    return () => clearInterval(intervalo);
  }, [enProceso]);

  const iniciarActividad = (actividad: Actividad) => {
    setActividadSeleccionada(actividad);
    setSegundos(0);
    setEnProceso(true);

    if (actividad === "Respiración") {
      setPantalla("respiracion");
    } else {
      setPantalla("rutina");
    }
  };

  const iniciarRutina = (dia: string, grupo: string) => {
    setRutinaActual({ dia, grupo });
    setActividadSeleccionada("Ejercicio");
    setSegundos(0);
    setEnProceso(true);
    setPantalla("rutina");
  };

  const guardarRegistro = () => {
    if (!actividadSeleccionada) {
      Alert.alert("Error", "Selecciona una actividad primero.");
      return;
    }

    if (segundos === 0) {
      Alert.alert("Error", "Debes realizar la actividad al menos 1 segundo.");
      return;
    }

    const nuevoRegistro: Registro = {
      id: Date.now(),
      actividad: actividadSeleccionada,
      tiempo: segundos,
      fecha: new Date().toLocaleDateString(),
      diaRutina: rutinaActual?.dia,
      grupoRutina: rutinaActual?.grupo,
      calorias,
      pasos,
    };

    setRegistros([...registros, nuevoRegistro]);
    setEnProceso(false);
    setSegundos(0);
    setActividadSeleccionada(null);
    setRutinaActual(null);
    setPantalla("inicio");

    Alert.alert("Guardado", "Registro guardado correctamente.");
  };

  const cancelarActividad = () => {
    setEnProceso(false);
    setSegundos(0);
    setActividadSeleccionada(null);
    setRutinaActual(null);
    setPantalla("inicio");
  };

  const reiniciarDatos = async () => {
    await AsyncStorage.clear();
    setPasos(0);
    setRegistros([]);
    setMetaPasos(10000);
    setSegundos(0);
    setEnProceso(false);
    setActividadSeleccionada(null);
    setRutinaActual(null);
    setPantalla("inicio");
  };

  const abrirActividad = (actividad: Actividad) => {
    if (actividad === "Ejercicio") {
      setPantalla("rutina");
      return;
    }

    iniciarActividad("Respiración");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.watch}>
        <View style={styles.content}>
          {pantalla === "inicio" && (
            <>
              <Text style={styles.title}>PulseFit</Text>
              <Text style={styles.subtitle}>Fitness, sueño y salud en tu muñeca.</Text>

              <Text style={styles.clockText}>
                {new Date().toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </Text>

              <Text style={styles.dateText}>
                {new Date().toLocaleDateString()}
              </Text>

              <StepCounterCard
                pasos={pasos}
                estadoSensor={estadoSensor}
                calorias={calorias}
                metaPasos={metaPasos}
                progresoMeta={progresoMeta}
                ritmoCardiaco={ritmoCardiaco}
              />
            </>
          )}

          {pantalla === "actividades" && (
            <ActivitySelector
              onSelect={abrirActividad}
              onBack={() => setPantalla("inicio")}
            />
          )}

          {pantalla === "rutina" && (
            <ExerciseRoutineScreen
              segundos={segundos}
              enProceso={enProceso}
              onStart={iniciarRutina}
              onStop={guardarRegistro}
            />
          )}

          {pantalla === "actividad" && (
            <ActivityTimer
              actividad={actividadSeleccionada}
              segundos={segundos}
              onSave={guardarRegistro}
              onCancel={cancelarActividad}
            />
          )}

          {pantalla === "respiracion" && (
            <BreathingGuideScreen
              segundos={segundos}
              onSave={guardarRegistro}
              onCancel={cancelarActividad}
            />
          )}

          {pantalla === "informacion" && (
            <InfoScreen
              registros={registros}
              pasos={pasos}
              onBack={() => setPantalla("inicio")}
            />
          )}

          {pantalla === "graficas" && (
            <ChartsScreen
              pasos={pasos}
              registros={registros}
              onBack={() => setPantalla("inicio")}
            />
          )}

          {pantalla === "perfil" && (
            <ProfileScreen
              pasos={pasos}
              registros={registros}
              calorias={calorias}
              onBack={() => setPantalla("inicio")}
              onReset={reiniciarDatos}
              onOpenGoals={() => setPantalla("meta")}
              onOpenCharts={() => setPantalla("graficas")}
              onOpenSleep={() => setPantalla("sueno")}
            />
          )}

          {pantalla === "meta" && (
            <GoalScreen
              metaPasos={metaPasos}
              onChangeGoal={setMetaPasos}
              onBack={() => setPantalla("perfil")}
            />
          )}
          {pantalla === "sueno" && (
            <SleepScreen onBack={() => setPantalla("perfil")} />
          )}
        </View>

        <View style={styles.menuBottom}>
          <TouchableOpacity
            style={[
              styles.menuButton,
              pantalla === "inicio" && styles.activeMenu,
            ]}
            onPress={() => setPantalla("inicio")}
          >
            <Text style={styles.menuIcon}>⌚</Text>
            <Text style={styles.menuText}>Inicio</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.menuButton,
              (pantalla === "actividades" ||
                pantalla === "rutina" ||
                pantalla === "actividad" ||
                pantalla === "respiracion") &&
                styles.activeMenu,
            ]}
            onPress={() => setPantalla("actividades")}
          >
            <Text style={styles.menuIcon}>🏋️</Text>
            <Text style={styles.menuText}>Actividad</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.menuButton,
              pantalla === "informacion" && styles.activeMenu,
            ]}
            onPress={() => setPantalla("informacion")}
          >
            <Text style={styles.menuIcon}>📋</Text>
            <Text style={styles.menuText}>Info</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.menuButton,
              (pantalla === "perfil" || pantalla === "meta" || pantalla === "graficas" || pantalla === "sueno") &&
styles.activeMenu
            ]}
            onPress={() => setPantalla("perfil")}
          >
            <Text style={styles.menuIcon}>👤</Text>
            <Text style={styles.menuText}>Perfil</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}