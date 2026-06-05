"use client";

import { useState } from "react";
import { RECIPES, THREADS, RECIPE_PROMPTS, coCreate, type Recipe } from "@/lib/ops";

export function Recipes() {
  const [votes, setVotes] = useState<Record<string, number>>(Object.fromEntries(RECIPES.map((r) => [r.name, r.score])));
  const [prompt, setPrompt] = useState(RECIPE_PROMPTS[0]);
  const [drafted, setDrafted] = useState<Recipe | null>(null);

  const upvote = (name: string) => setVotes((v) => ({ ...v, [name]: (v[name] ?? 0) + 1 }));

  return (
    <div>
      <div className="recipes-grid" style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "1.6rem", alignItems: "start" }}>
        {/* marketplace */}
        <div className="card pad-lg">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span className="eyebrow">Recipe marketplace</span>
            <span className="mono faint" style={{ fontSize: "0.6rem", letterSpacing: "0.12em" }}>UPVOTES</span>
          </div>
          <div style={{ display: "grid", gap: "0.7rem", marginTop: "1.2rem" }}>
            {RECIPES.map((r, i) => (
              <div key={r.name} className={`card ${i === 0 ? "frame" : ""}`} style={{ padding: "0.9rem 1rem", borderColor: i === 0 ? "oklch(86% 0.26 146 / 0.5)" : undefined }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem" }}>
                  <strong style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-sm)" }}>{i === 0 && <span className="mono" style={{ color: "var(--green-bright)", marginRight: "0.4rem" }}>★ TOP</span>}{r.name}</strong>
                  <button onClick={() => upvote(r.name)} className="mono" aria-label={`Upvote ${r.name}`} style={{ cursor: "pointer", border: "1px solid var(--hairline-strong)", background: "transparent", borderRadius: 5, padding: "0.2rem 0.5rem", fontSize: "0.66rem", color: "var(--green-bright)", whiteSpace: "nowrap" }}>▲ {votes[r.name]}</button>
                </div>
                <p className="faint" style={{ margin: "0.4rem 0 0.7rem", fontSize: "var(--text-sm)" }}>{r.blurb}</p>
                <div style={{ display: "flex", gap: "0.35rem", flexWrap: "wrap" }}>
                  {r.tags.map((t) => <span key={t} className="pill" style={{ transform: "scale(0.82)", transformOrigin: "left center" }}>{t}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI assisted */}
        <div className="card pad-lg">
          <span className="eyebrow">AI-assisted recipe</span>
          <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} aria-label="Recipe prompt" rows={3}
            style={{ width: "100%", marginTop: "1rem", background: "var(--bg-deep)", border: "1px solid var(--hairline-strong)", borderRadius: 8, padding: "0.7rem 0.8rem", color: "var(--text)", fontFamily: "var(--font-mono)", fontSize: "var(--text-sm)", resize: "vertical" }} />
          <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", margin: "0.7rem 0" }}>
            {RECIPE_PROMPTS.map((p) => (
              <button key={p} onClick={() => setPrompt(p)} className="mono" style={{ cursor: "pointer", borderRadius: 999, padding: "0.28rem 0.6rem", fontSize: "0.6rem", border: "1px solid var(--hairline-strong)", background: "transparent", color: "var(--text-dim)" }}>{p.slice(0, 28)}…</button>
            ))}
          </div>
          <button className="btn primary" onClick={() => setDrafted(coCreate(prompt))} style={{ width: "100%" }}>Co-create with copilot</button>
          {drafted ? (
            <div className="card frame" style={{ marginTop: "1.1rem", padding: "0.9rem 1rem", background: "oklch(16% 0.03 158 / 0.5)" }}>
              <div className="mono" style={{ fontSize: "0.56rem", letterSpacing: "0.12em", color: "var(--green-bright)", marginBottom: "0.4rem" }}>● DRAFTED</div>
              <strong style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-sm)" }}>{drafted.name}</strong>
              <p className="faint" style={{ margin: "0.4rem 0 0.6rem", fontSize: "var(--text-sm)" }}>{drafted.blurb}</p>
              <div style={{ display: "flex", gap: "0.35rem", flexWrap: "wrap" }}>{drafted.tags.map((t) => <span key={t} className="pill green" style={{ transform: "scale(0.82)", transformOrigin: "left center" }}>{t}</span>)}</div>
            </div>
          ) : (
            <p className="faint" style={{ fontSize: "var(--text-sm)", marginTop: "1rem" }}>Click co-create to draft a fresh recipe with the copilot — it folds community wisdom into a Clover Gateway + Clover Payment checkout.</p>
          )}
        </div>
      </div>

      {/* knowledge layer */}
      <div className="card pad-lg" style={{ marginTop: "1.6rem" }}>
        <span className="eyebrow">Gamified knowledge layer</span>
        <p className="faint" style={{ fontSize: "var(--text-sm)", margin: "0.8rem 0 1.2rem" }}>Share tactics, vote on the strongest ideas, and let the copilot fold community wisdom into each new checkout prompt.</p>
        <div style={{ display: "grid", gap: "0.6rem" }}>
          {THREADS.map((t) => (
            <div key={t.title} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.8rem 1rem", border: "1px solid var(--hairline)", borderRadius: 8 }}>
              <div>
                <strong style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-sm)" }}>{t.title}</strong>
                <div className="faint mono" style={{ fontSize: "0.62rem", marginTop: "0.2rem" }}>{t.replies} replies</div>
              </div>
              <span className="mono numeral" style={{ color: "var(--green-bright)" }}>Score {t.score}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`@media (max-width: 880px){ .recipes-grid { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}
