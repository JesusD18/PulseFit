import * as FileSystem from "expo-file-system/legacy";
import * as Sharing from "expo-sharing";
import { Registro } from "../types/activity";

export const exportarHistorial = async (registros: Registro[]) => {
  if (registros.length === 0) {
    alert("No hay registros para exportar.");
    return;
  }

  let contenido = "Fecha,Actividad,Tiempo,Calorias,Pasos\n";

  registros.forEach((item) => {
    const minutos = Math.floor(item.tiempo / 60);
    const actividad = item.diaRutina
      ? `${item.diaRutina} - ${item.grupoRutina}`
      : item.actividad;

    contenido += `${item.fecha},${actividad},${minutos} min,${
      item.calorias || 0
    },${item.pasos || 0}\n`;
  });

  const ruta = FileSystem.documentDirectory + "historial_smartwatch.csv";

  await FileSystem.writeAsStringAsync(ruta, contenido);

  await Sharing.shareAsync(ruta);
};