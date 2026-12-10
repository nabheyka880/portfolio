import {defineConfig, fontProviders} from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
    vite: {
        plugins: [tailwindcss()]
    },

    fonts: [
        {
            provider: fontProviders.bunny(),
            name: "Comic Relief",
            cssVariable: "--font-comic-relief"
        }
    ]
})