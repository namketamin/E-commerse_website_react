import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import path from "node:path";

// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            "@": path.resolve(_dirname, "src"),
            "@components": path.resolve(_dirname, "src/components"),
            "@icon": path.resolve(_dirname, "src/assets/icons"),
        },
    },
});
