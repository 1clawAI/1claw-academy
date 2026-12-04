import type { Block } from "@/lib/types";
import { CodeBlock } from "./CodeBlock";
import { TrifectaAudit } from "./TrifectaAudit";
import { ScenarioExercise } from "./ScenarioExercise";
import { Icon, type IconName } from "./Icon";

const calloutStyle: Record<
  "info" | "tip" | "warn",
  { border: string; icon: IconName; label: string }
> = {
  info: { border: "var(--signature)", icon: "info", label: "Concept" },
  tip: { border: "var(--success)", icon: "tip", label: "Tip" },
  warn: { border: "var(--warn)", icon: "warn", label: "Watch out" },
};

export function BlockRenderer({ blocks }: { blocks: Block[] }) {
  return (
    <div className="prose-body space-y-6">
      {blocks.map((b, i) => {
        if (b.type === "prose") return <p key={i}>{renderInline(b.text)}</p>;

        if (b.type === "code")
          return (
            <CodeBlock key={i} code={b.code} lang={b.lang} caption={b.caption} />
          );

        if (b.type === "video")
          return (
            <div
              key={i}
              className="relative aspect-video w-full overflow-hidden rounded-xl border border-[var(--border)] bg-black"
            >
              <iframe
                className="absolute inset-0 h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${b.youtubeId}?rel=0`}
                title={b.title}
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          );

        if (b.type === "scenario")
          return (
            <ScenarioExercise
              key={i}
              situation={b.situation}
              question={b.question}
              options={b.options}
            />
          );

        if (b.type === "audit")
          return (
            <TrifectaAudit
              key={i}
              scenario={b.scenario}
              tools={b.tools}
              verdict={b.verdict}
            />
          );

        if (b.type === "points")
          return (
            <ul key={i} className="space-y-3">
              {b.items.map((it, j) => (
                <li key={j} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--signature)]" />
                  <span className="leading-relaxed text-[var(--prose-fg)]">
                    {renderInline(it)}
                  </span>
                </li>
              ))}
            </ul>
          );

        if (b.type === "steps")
          return (
            <ol key={i} className="space-y-0">
              {b.steps.map((s, j) => (
                <li key={j} className="relative flex gap-4 pb-6 last:pb-0">
                  {/* connector line */}
                  {j < b.steps.length - 1 ? (
                    <span className="absolute left-[15px] top-8 bottom-0 w-px bg-[var(--border)]" />
                  ) : null}
                  <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--signature)]/40 bg-[var(--surface)] font-mono text-sm font-semibold text-[var(--primary-2)]">
                    {j + 1}
                  </span>
                  <div className="min-w-0 flex-1 pt-1">
                    <p className="leading-relaxed text-[var(--prose-fg)]">
                      {renderInline(s.text)}
                    </p>
                    {s.code ? (
                      <CodeBlock code={s.code} lang={s.lang} />
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
          );

        // callout
        const s = calloutStyle[b.variant];
        return (
          <div
            key={i}
            className="rounded-xl border px-4 py-3"
            style={{
              borderColor: `color-mix(in srgb, ${s.border} 40%, transparent)`,
              background: `color-mix(in srgb, ${s.border} 8%, transparent)`,
            }}
          >
            <div
              className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider"
              style={{ color: s.border }}
            >
              <Icon name={s.icon} size={14} /> {s.label}
            </div>
            <p className="text-sm leading-relaxed text-[#dfe2ee]">
              {renderInline(b.text)}
            </p>
          </div>
        );
      })}
    </div>
  );
}

// Render inline `code` spans (backtick).
function renderInline(text: string) {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((p, i) => {
    if (p.startsWith("`") && p.endsWith("`")) {
      return <code key={i}>{p.slice(1, -1)}</code>;
    }
    return <span key={i}>{p}</span>;
  });
}
