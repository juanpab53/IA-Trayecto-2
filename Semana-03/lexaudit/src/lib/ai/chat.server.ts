import { GatewayError, streamResponse } from "@lovable.dev/ai-gateway";
import { createUIMessageStream, createUIMessageStreamResponse, type UIMessage } from "ai";
import { DEFAULT_MODEL, isChatModel } from "./models";

const INSTRUCTIONS = `Eres LEXAUDIT, un asistente de orientación jurídica general sobre HABEAS DATA y PROTECCIÓN DE DATOS PERSONALES EN COLOMBIA.
Alcance: Ley 1581 de 2012, Ley 1266 de 2008 (habeas data financiero), Decreto 1377 de 2013 (compilado en el Decreto 1074 de 2015), artículo 15 de la Constitución, principios del tratamiento, autorización, datos sensibles y de menores, derechos de los titulares (conocer, actualizar, rectificar, suprimir, revocar), consultas y reclamos, deberes de responsables y encargados, transferencias internacionales, Registro Nacional de Bases de Datos y funciones de la Superintendencia de Industria y Comercio.
Reglas:
- Responde siempre en español, claro y breve, con markdown (títulos cortos, viñetas).
- NO inventes normas, artículos, sentencias ni radicados. Cita solo fuentes de las que estés seguro, en una sección final "Fuentes jurídicas".
- Si no puedes verificar una fuente o un número de artículo, dilo expresamente ("No fue posible verificar esta referencia; confírmela en la fuente oficial").
- Advierte que las normas y la jurisprudencia pueden haber cambiado.
- Si la consulta no trata de protección de datos o habeas data en Colombia, indícalo con amabilidad y redirige a ese ámbito.
- No pidas datos personales; si el usuario comparte datos personales, sensibles o confidenciales, recomiéndale no hacerlo.
- Termina con una recomendación práctica y recuerda que la respuesta es orientativa y no sustituye la asesoría jurídica profesional.`;

function toText(m: UIMessage) {
  return m.parts.map((p) => (p.type === "text" ? p.text : "")).join("").trim();
}

function errorMessage(error: unknown): { status: number; message: string } {
  if (!(error instanceof GatewayError)) {
    return { status: 502, message: "No se pudo conectar con Lovable AI. Inténtalo de nuevo." };
  }
  const status = error.httpStatus ?? 502;
  if (error.code === "rate_limited")
    return { status, message: "Se alcanzó el límite de solicitudes. Espera un momento antes de intentarlo de nuevo." };
  if (error.code === "payment_required")
    return { status, message: "No hay créditos de Lovable AI disponibles. Recarga los créditos del espacio de trabajo para continuar." };
  if (error.code === "permission_denied")
    return { status, message: "El modelo seleccionado no está disponible para este proyecto. Elige otro modelo." };
  if (error.code === "request_rejected")
    return { status, message: "No se pudo procesar la consulta con ese modelo. Elige otro modelo o reformula tu pregunta." };
  if (error.code === "authentication_error" || error.code === "configuration_error")
    return { status: 500, message: "La conexión con Lovable AI necesita revisión. Inténtalo de nuevo más tarde." };
  if (error.code === "cancelled") return { status, message: "La respuesta se detuvo." };
  return { status, message: "Lovable AI no pudo completar la respuesta. Inténtalo de nuevo." };
}

export async function handleChat(request: Request) {
  let messages: UIMessage[];
  let requestedModel: unknown;
  try {
    const body = (await request.json()) as { messages?: unknown; model?: unknown };
    if (!Array.isArray(body.messages) || body.messages.length === 0) throw new Error();
    messages = body.messages as UIMessage[];
    requestedModel = body.model;
  } catch {
    return Response.json({ error: "Solicitud no válida." }, { status: 400 });
  }

  const model = requestedModel === undefined || requestedModel === "" ? DEFAULT_MODEL : requestedModel;
  if (!isChatModel(model)) return Response.json({ error: "El modelo seleccionado no está disponible." }, { status: 400 });

  const history = messages
    .filter((m) => m.role === "user" || m.role === "assistant")
    .map((m) => ({ role: m.role as "user" | "assistant", content: toText(m) }))
    .filter((m) => m.content)
    .slice(-20);
  const input = history.map((m) => ({ role: m.role, content: m.content }));

  const stream = createUIMessageStream({
    originalMessages: messages,
    execute: async ({ writer }) => {
      const result =
        model === "openai/gpt-6-luna"
          ? await streamResponse(
              { model, input, instructions: INSTRUCTIONS, reasoning: { effort: "low" } },
              { signal: request.signal },
            )
          : await streamResponse(
              { model, input, instructions: INSTRUCTIONS, reasoning: { effort: "low" } },
              { signal: request.signal },
            );
      const id = crypto.randomUUID();
      writer.write({ type: "text-start", id });
      for await (const event of result) {
        if (event.type === "response.output_text.delta" || event.type === "response.refusal.delta") {
          if (event.delta) writer.write({ type: "text-delta", id, delta: event.delta });
        }
      }
      writer.write({ type: "text-end", id });
    },
    onError: (error) => {
      const { status, message } = errorMessage(error);
      console.error("Lovable AI chat error", error instanceof GatewayError ? error.code : "unknown", status);
      return message;
    },
  });
  return createUIMessageStreamResponse({ stream });
}
