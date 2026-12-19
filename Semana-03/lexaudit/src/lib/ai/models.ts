export const DEFAULT_MODEL = "openai/gpt-6.1-sol";

export const MODELS = [
  { id: DEFAULT_MODEL, name: "GPT-6.1 Sol" },
  { id: "openai/gpt-6-luna", name: "GPT-6 Luna · rápido" },
] as const;

export type ChatModel = (typeof MODELS)[number]["id"];

export function isChatModel(value: unknown): value is ChatModel {
  return typeof value === "string" && MODELS.some((model) => model.id === value);
}
