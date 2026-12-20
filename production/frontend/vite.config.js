import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The browser only ever talks to this Vite server, using relative /api URLs.
// Vite forwards /api to the Flask backend, so the app works the same whether
// you open it at localhost:3000, a LAN/Tailscale IP, or behind Caddy.
//   BACKEND_URL   where Flask is reachable from this server
//                 (docker-compose sets http://backend:5000; default is local dev)
//   ALLOWED_HOSTS comma-separated hostnames you browse to, e.g. a Tailscale
//                 MagicDNS name or Caddy domain. localhost and raw IPs always work.
const backend = process.env.BACKEND_URL || "http://localhost:5000";
const allowedHosts = (process.env.ALLOWED_HOSTS || "")
  .split(",")
  .map((h) => h.trim())
  .filter(Boolean);

export default defineConfig({
  plugins: [react()],
  server: {
    host: "0.0.0.0",
    port: 3000,
    allowedHosts,
    proxy: {
      "/api": { target: backend, changeOrigin: true },
    },
  },
});
