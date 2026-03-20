import { defineConfig } from "vite-plus";
import { devtools } from "@tanstack/devtools-vite";

import { tanstackStart } from "@tanstack/react-start/plugin/vite";

import viteReact from "@vitejs/plugin-react";

const config = defineConfig({
  lint: { options: { typeAware: true, typeCheck: true } },
  plugins: [
    devtools(),
    tanstackStart(),
    viteReact(),
  ],
  resolve: {
    tsconfigPaths: true
  },
});

export default config;
