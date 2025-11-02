import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path, { resolve } from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8087,
    watch: {
      usePolling: true,
      interval: 1000,
    },
    hmr: {
      overlay: true,
    },
  },
  preview: {
    host: "::", // Você pode querer manter o mesmo host do server ou ajustar conforme necessário
    port: 8087, // Você pode querer manter a mesma porta do server ou ajustar conforme necessário
    allowedHosts: [
      "intelli.chatbot.neurohive.systems"
    ],
  },
  plugins: [
    react(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
