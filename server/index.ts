import { createServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  try {
    const server = await createServer({
      configFile: path.resolve(__dirname, "../vite.config.js"),
      server: {
        port: 5000,
        host: "0.0.0.0",
        strictPort: true,
      },
    });

    await server.listen();
    console.log("✨ Vite dev server running on http://0.0.0.0:5000");
    console.log("📂 Serving from:", server.config.root);
  } catch (error) {
    console.error("❌ Error starting server:", error);
    process.exit(1);
  }
}

startServer();