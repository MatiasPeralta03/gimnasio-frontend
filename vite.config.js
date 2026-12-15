import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Servidor de desarrollo en el puerto 5173. No hay proxy: el front le pide los datos
// directo al back (http://localhost:8080), que autoriza este origen con su CorsConfig.
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, strictPort: true },
});
