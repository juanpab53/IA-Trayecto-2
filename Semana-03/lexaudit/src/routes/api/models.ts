import { createFileRoute } from "@tanstack/react-router";
import { DEFAULT_MODEL, MODELS } from "@/lib/ai/models";

export const Route = createFileRoute("/api/models")({
  server: {
    handlers: {
      GET: () => Response.json({ default: DEFAULT_MODEL, models: MODELS }),
    },
  },
});
