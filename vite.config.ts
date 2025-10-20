import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
// });

// export default defineConfig({
//   base: "/admin/", // <<< IMPORTANT
//   plugins: [react()],
// });

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        target: "https://localhost:7053", // your backend
        changeOrigin: true,
        secure: false, // allow self-signed dev cert
        rewrite: (path) => path.replace(/^\/api/, ""), // /api/Logs/query -> /Logs/query
      },
    },
  },
});
