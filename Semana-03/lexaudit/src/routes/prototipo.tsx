import { createFileRoute } from "@tanstack/react-router";
import body from "@/legacy/lexaudit-body.html?raw";
import legacyCss from "@/legacy/lexaudit.css?url";

export const Route = createFileRoute("/prototipo")({
  head: () => ({
    meta: [
      { title: "LEXAUDIT | Prototipo original" },
      { name: "description", content: "LEXAUDIT - Asistente de orientación jurídica general sobre contratos y legislación colombiana." },
      { property: "og:title", content: "LEXAUDIT | Prototipo original" },
      { property: "og:description", content: "Prototipo de orientación jurídica general sobre contratos y legislación colombiana." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "stylesheet", href: legacyCss }],
  }),
  component: Index,
});

// Original HTML/CSS-only prototype rendered verbatim (radio/label CSS state machine, no JS).
function Index() {
  return (
    <>
      <style>{".answer-list { list-style: disc; }"}</style>
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: body }} />
    </>
  );
}
