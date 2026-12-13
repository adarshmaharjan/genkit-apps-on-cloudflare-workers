import { setGenkitRuntimeConfig } from "genkit";

const isWorkerRuntime = "WebSocketPair" in globalThis;

setGenkitRuntimeConfig({
  jsonSchemaMode: "interpret",
  sandboxedRuntime: isWorkerRuntime,
});
