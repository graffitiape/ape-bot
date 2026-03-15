import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import { readdirSync, readFileSync } from "fs";

const dataDir = path.resolve(__dirname, "data/suggestions");

function suggestionsApi(): Plugin {
  return {
    name: "suggestions-api",
    configureServer(server) {
      server.middlewares.use("/api/suggestions", (req, res, next) => {
        // Only handle exact match and /:date paths
        const url = req.url ?? "/";

        if (url === "/" || url === "") {
          try {
            const files = readdirSync(dataDir)
              .filter((f) => f.endsWith(".json"))
              .map((f) => f.replace(".json", ""))
              .sort()
              .reverse();
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ dates: files }));
          } catch {
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ dates: [] }));
          }
          return;
        }

        const date = url.replace(/^\//, "");
        if (/^\d{4}-\d{2}-\d{2}$/.test(date)) {
          try {
            const data = readFileSync(
              path.join(dataDir, `${date}.json`),
              "utf-8",
            );
            res.setHeader("Content-Type", "application/json");
            res.end(data);
          } catch {
            res.statusCode = 404;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ error: "No suggestions for this date" }));
          }
          return;
        }

        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), suggestionsApi()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
