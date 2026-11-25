export const obtenerTurnoPorHoraDeCierre = (horaDeCierre) => {
  const [hora, minuto] = horaDeCierre.split(":").map(Number);
  const minutosDeCierre = hora * 60 + minuto;

  if (hora >= 23 || minutosDeCierre <= 6 * 60) return "meta_nocturno";
  if (minutosDeCierre > 6 * 60 + 30 && minutosDeCierre <= 14 * 60 + 30) {
    return "meta_matutino";
  }
  return "meta_vespertino";
};
