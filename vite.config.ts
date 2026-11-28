import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// Social crawlers (Facebook, LinkedIn, WhatsApp…) need absolute URLs for og:image / og:url.
// Set VITE_SITE_URL (e.g. https://martianpizza.com) in .env or the host's build env.
// Netlify's URL and Vercel's production URL are picked up automatically as fallbacks.
const siteUrlPlugin = (mode: string): Plugin => {
  const env = { ...process.env, ...loadEnv(mode, process.cwd(), "") };
  const vercelUrl = env.VERCEL_PROJECT_PRODUCTION_URL && `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`;
  const siteUrl = (env.VITE_SITE_URL || env.URL || vercelUrl || "").replace(/\/+$/, "");

  return {
    name: "site-url",
    // "pre" so the placeholder is replaced before Vite parses href/content URLs.
    transformIndexHtml: {
      order: "pre",
      handler: (html) => html.split("%SITE_URL%").join(siteUrl),
    },
  };
};

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    siteUrlPlugin(mode),
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
