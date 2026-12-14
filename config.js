// Configuración de esta instalación (una por consultorio).
// - demo: true solo en la página de demostración (datos de ejemplo en el navegador). En un cliente: demo: false.
// - Con Supabase, los datos se comparten entre los usuarios del consultorio y piden usuario y contraseña.
//   Usa SOLO la clave pública "publishable" / "anon" (nunca la "secret" / "service_role").
window.DENTAL_CONFIG = {
  supabaseUrl: "",
  supabaseKey: "",
  // Nombre y color que se muestran antes de iniciar sesión (luego se pueden cambiar en Ajustes)
  nombre: "Consultorio Dental",
  color: "#0f766e",
  // Solo para la página de demostración. En la copia de un cliente pon false.
  demo: true
};
