// AgendaYa · reservas para un negocio local (peluquería, barbería, consultorio)
// Problema: el negocio agenda por WhatsApp y en un cuaderno; se cruzan las citas.
// Regla del negocio: no puede haber dos reservas el mismo día a la misma hora.

module.exports = {
  id: "agendaya",
  nombre: "Nexo Dental",
  eslogan: "Precision que transforma sonrisas",
  icono: "🦷",
  color: "#9BF3F0",
  tabla: "reservas",
  titulo: "Nueva reserva",
  tituloLista: "Próximas reservas",
  boton: "Reservar",
  campos: [
    { nombre: "cliente", etiqueta: "Tu nombre", tipo: "texto", requerido: true },
    { nombre: "identificacion", etiqueta: "Tu documento de identidad", tipo: "texto", requerido: true },
    { nombre: "servicio", etiqueta: "Servicio", tipo: "opcion", requerido: true, opciones: ["Limpieza", "Resinas", "Blanqueamiento", "Cordales", "Ortodoncia"] },
    { nombre: "fecha", etiqueta: "Fecha", tipo: "fecha", requerido: true },
    { nombre: "hora", etiqueta: "Hora", tipo: "opcion", requerido: true, opciones: ["9:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00", "17:00"] },
    { nombre: "preferencia", etiqueta: "Elige por quien quieres ser atendido", tipo: "parrafo", requerido: false },
  ],
  // Si la base de datos rechaza un duplicado (ver db/agendaya.sql), la API responde este mensaje
  mensajeDuplicado: "Ese día y esa hora ya están reservados. Elige otro horario.",
};
