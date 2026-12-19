import { describe, expect, it } from "vitest";
import { DEFAULT_MODEL, MODELS, isChatModel } from "@/lib/ai/models";

describe("Lovable AI chat models", () => {
  it("uses GPT-6.1 Sol as the default", () => expect(DEFAULT_MODEL).toBe("openai/gpt-6.1-sol"));
  it("includes the default in the selectable models", () =>
    expect(MODELS.some((model) => model.id === DEFAULT_MODEL)).toBe(true));
  it("accepts the fast GPT-6 Luna option", () => expect(isChatModel("openai/gpt-6-luna")).toBe(true));
  it("rejects a model outside the server allowlist", () =>
    expect(isChatModel("nvidia/nemotron-3.5-lightning:free")).toBe(false));
  it("rejects a non-string model", () => expect(isChatModel(null)).toBe(false));
});
