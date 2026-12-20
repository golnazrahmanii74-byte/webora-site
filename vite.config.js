import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Host/origin allowlists for the Base44 preview proxy are supplied at runtime
// through __VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS, so no host config is needed here.
export default defineConfig({
  plugins: [react()],
  server: {
    host: "0.0.0.0",
    port: 5173,
    strictPort: true,
  },
});
