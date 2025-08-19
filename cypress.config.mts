import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: "http://localhost:5173", // adjust if needed
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});