import { createFileRoute, Link } from "@tanstack/react-router";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useEffect, useMemo, useState } from "react";
import { DEFAULT_MODEL } from "@/lib/ai/models";
import {
  Conversation,
  ConversationContent,
  ConversationEmptyState,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@/components/ai-elements/prompt-input";
import { Reasoning, ReasoningContent, ReasoningTrigger } from "@/components/ai-elements/reasoning";
import { Shimmer } from "@/components/ai-elements/shimmer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LEXAUDIT | Habeas data y protección de datos en Colombia" },
      { name: "description", content: "Orientación general sobre la Ley 1581 de 2012, habeas data y protección de datos personales en Colombia." },
      { property: "og:title", content: "LEXAUDIT | Habeas data y protección de datos en Colombia" },
      { property: "og:description", content: "Asistente de orientación sobre habeas data colombiano con Lovable AI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const SUGGESTIONS = [
  "¿Qué derechos tengo como titular según la Ley 1581 de 2012?",
  "¿Cuándo se necesita autorización para tratar datos personales?",
  "¿Cómo presento un reclamo para suprimir mis datos de una base?",
  "¿Qué se considera un dato sensible en Colombia?",
];

const modelRef = { current: DEFAULT_MODEL };

function friendly(msg: string) {
  try {
    const j = JSON.parse(msg);
    if (j?.error) return String(j.error);
  } catch {}
  if (/fetch|network/i.test(msg)) return "No se pudo conectar. Revisa tu conexión e inténtalo de nuevo.";
  return msg || "No se pudo conectar. Inténtalo de nuevo.";
}

function Index() {
  const [input, setInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [model, setModel] = useState(DEFAULT_MODEL);
  const [models, setModels] = useState<{ id: string; name: string }[]>([]);
  const [modelsState, setModelsState] = useState<"loading" | "ok" | "error">("loading");
  useEffect(() => {
    fetch("/api/models")
      .then(async (r) => {
        const j = await r.json();
        if (!r.ok) throw new Error(j.error);
        setModels(j.models);
        setModelsState("ok");
        if (!j.models.some((m: { id: string }) => m.id === DEFAULT_MODEL) && j.models[0]) setModel(j.models[0].id);
      })
      .catch(() => setModelsState("error"));
  }, []);
  const transport = useMemo(
    () => new DefaultChatTransport({ api: "/api/chat", body: () => ({ model: modelRef.current }) }),
    [],
  );
  modelRef.current = model;
  const { messages, sendMessage, status, stop } = useChat({
    transport,
    onError: (e) => setError(friendly(e.message)),
  });
  const busy = status === "submitted" || status === "streaming";

  const send = (text: string) => {
    const t = text.trim();
    if (!t || busy) return;
    setError(null);
    sendMessage({ text: t });
    setInput("");
  };
  const last = messages[messages.length - 1];
  const waiting = status === "submitted" || (status === "streaming" && last?.role === "user");

  return (
    <main className="mx-auto flex h-dvh max-w-3xl flex-col bg-card shadow-sm sm:my-0 sm:border-x">
      <header className="flex items-center gap-3 bg-primary px-5 py-3 text-primary-foreground">
        <img src="/lexaudit-logo.png" alt="Logo de LEXAUDIT" className="size-11 shrink-0 rounded-lg object-contain" />
        <div className="flex-1">
          <h1 className="font-display text-lg tracking-wide">LEXAUDIT</h1>
          <p className="text-xs opacity-80">Habeas data y protección de datos · Ley 1581 de 2012</p>
        </div>
        <Link to="/prototipo" className="text-xs underline decoration-gold underline-offset-4 opacity-80 hover:opacity-100">
          Ver prototipo original
        </Link>
      </header>

      <aside className="border-b bg-notice px-5 py-2 text-xs text-notice-foreground">
        <strong>Aviso:</strong> tus consultas son procesadas por Lovable AI y sus proveedores de IA. No escribas datos personales, sensibles ni confidenciales. Las respuestas son orientativas, pueden contener fuentes no verificadas y no sustituyen la asesoría jurídica profesional.
      </aside>

      <Conversation className="min-h-0 flex-1">
        <ConversationContent className="min-h-full">
          {messages.length === 0 ? (
            <ConversationEmptyState>
              <img src="/lexaudit-logo.png" alt="" className="size-16 shrink-0 rounded-xl object-contain" />
              <h2 className="font-display text-2xl text-foreground">¿Qué duda tienes sobre tus datos personales?</h2>
              <p className="max-w-md text-sm text-muted-foreground">
                Pregunta sobre autorización, derechos del titular, reclamos, datos sensibles o deberes de las empresas.
              </p>
              <div className="mt-2 grid w-full max-w-lg gap-2 sm:grid-cols-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="rounded-lg border bg-background px-3 py-2 text-left text-sm text-foreground transition hover:border-gold hover:bg-accent"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </ConversationEmptyState>
          ) : (
            messages.map((m) => (
              <Message from={m.role} key={m.id}>
                <MessageContent className="group-[.is-user]:bg-chat-user group-[.is-user]:text-chat-user-foreground">
                  {m.parts.map((p, i) => {
                    if (p.type === "text")
                      return m.role === "user" ? (
                        <p key={i} className="whitespace-pre-wrap">{p.text}</p>
                      ) : (
                        <MessageResponse key={i}>{p.text}</MessageResponse>
                      );
                    if (p.type === "reasoning" && p.text)
                      return (
                        <Reasoning key={i} isStreaming={status === "streaming" && m.id === last?.id && i === m.parts.length - 1}>
                          <ReasoningTrigger />
                          <ReasoningContent>{p.text}</ReasoningContent>
                        </Reasoning>
                      );
                    return null;
                  })}
                </MessageContent>
              </Message>
            ))
          )}
          {waiting && <Shimmer className="text-sm">Analizando tu consulta…</Shimmer>}
          {error && <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>

      <div className="border-t p-3">
        <PromptInput onSubmit={(msg) => send(msg.text)}>
          <PromptInputTextarea
            value={input}
            onChange={(e) => setInput(e.currentTarget.value)}
            placeholder="Escribe tu consulta sin datos personales…"
          />
          <PromptInputFooter className="justify-between gap-2">
            <select
              aria-label="Modelo de Lovable AI"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              disabled={busy || modelsState !== "ok"}
              className="min-w-0 max-w-[70%] truncate rounded-md border bg-background px-2 py-1 text-xs text-foreground"
            >
              {modelsState === "ok" ? (
                models.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)
              ) : (
                <option value={model}>{modelsState === "loading" ? "Cargando modelos…" : "Modelos no disponibles"}</option>
              )}
            </select>
            <PromptInputSubmit status={status} onStop={stop} disabled={!busy && !input.trim()} />
          </PromptInputFooter>
        </PromptInput>
      </div>
    </main>
  );
}
