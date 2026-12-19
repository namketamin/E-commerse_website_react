import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import path from "node:path";

// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "src"),
            "@components": path.resolve(__dirname, "src/components"),
            "@icons": path.resolve(__dirname, "src/assets/icons"),
            "@styles": path.resolve(__dirname, "src/assets/styles"),
            "@pages": path.resolve(__dirname, "./src/pages"),
            "@contexts": path.resolve(__dirname, "src/contexts"),
        },
    },
});
