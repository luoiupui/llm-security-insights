# Knowledge Invariant System (KIS) — Heritage Seed Manifest

**Parent project:** LLM Security Insights (ThreatGraph CTI pipeline)
**Purpose:** Seed document carried into the forked project "Knowledge Invariant System" from commit zero.
**Status:** v1.0-DRAFT. Invariant Verifier placement intentionally left open (see §6).

---

## 1. Why this fork exists

ThreatGraph unifies the LLM's *inherent* reasoning topology with the *external* KG via Graph-Native CoT. KIS adds a second unification: the **input document itself is given a formal skeleton** (Knowledge Skeleton Input Schema, KSIS) and the output KG must preserve declared **invariants** of that skeleton.

```text
ThreatGraph:  raw text ──> Graph-Native CoT ──> KG ──> validate/conflicts ──> attribution
KIS:          raw text ──> [Stage 0: Skeleton] ──> skeleton-aware CoT ──> KG ──> ... ──> [Invariant Verifier]
```

## 2. Inherited constraints (must hold in KIS)

- CTI domain is primary; Clinical stays simulation-only.
- Zero-shot on a frozen model (`google/gemini-3-flash-preview` via Lovable AI Gateway). No fine-tuning or few-shot in CTI/KG layers; corpora are evaluation-only. Fine-Tune Lab remains a simulation carve-out.
- Edge functions read reference tables with pagination (1,000-row Data API cap).
- Dirty-data filters (L1 identifier hygiene, L2 reliability) live in `supabase/functions/_shared/osint-filters.ts`.
- Dark UI, JetBrains Mono + Inter.

## 3. Inherited architecture map

| Code | Meaning | Where |
|---|---|---|
| L1–L6 | Macro pipeline stages: preprocess, RAG/context, LLM extraction, KB validate, conflicts, attribution | `supabase/functions/threat-*`, `kb-validate` |
| R1–R10 | Expert symbolic rules | `public/reports/symbolic-rules-formal-specification.md` |
| R11–R16 | Extensions (multimodal, hyperedge R14–R16) | conflicts function, hypergraph report |
| C1–C4 | Adaptive governance: temporal, kill-chain, LLM rule-mining + HITL, embedding anomaly | `runAdaptiveLayers` in `threat-conflicts`, `kg_rule_sets`, replay logs |
| Pathway A/B/C | Agent loop (experimental) / deterministic backbone (scored) / hyperedge-native | KG Construction panel |
| MCP | Public MCP server, 5 tools | `supabase/functions/v1/mcp` |

## 4. Inherited data & evaluation

| Corpus | Size | Role |
|---|---|---|
| Gold-56 | 56 human-labelled CTI cases | Only source of independent F1 evidence |
| GoldAug-CTI v1 | 336 (56 + 280 variants) | Robustness, not new labels |
| N1K | ≥1,000 ingested (CISA KEV, MITRE, RSS) | Scale/latency/cost only, no labels |
| DNRTI / CASIE | external | Loader only; licensed data required |
| OSINT dirty-data v2 | 20 cases × 3 noise levels | Fake admission ~9–10%; spam with new malware names open gap |

Reference: `corpus-and-evaluation-document-index.md`, `ablation_update.md`, `engineering_center_report.md`.

## 5. KSIS-v1 — Knowledge Skeleton Input Schema (summary)

```json
{
  "ksis_version": "1.0",
  "document": { "id": "string", "source": "url|feed", "reliability": "A-F", "published": "ISO-8601" },
  "sections": [{ "id": "s1", "role": "summary|technical|ioc|attribution|mitigation", "span": [0, 1200] }],
  "entity_anchors": [{ "id": "e1", "surface": "APT29", "type_hint": "intrusion-set", "kb_ref": "G0016?", "span": [120, 125] }],
  "event_frames": [{ "id": "f1", "trigger": "exploited", "roles": { "actor": "e1", "target": "e3", "instrument": "e2" }, "time": "t1" }],
  "temporal_spine": [{ "id": "t1", "value": "2024-04-12", "precision": "day" }, { "order": ["t1", "t2"] }],
  "claims": [{ "id": "c1", "frame": "f1", "modality": "asserted|suspected|denied", "confidence_hint": 0.7 }],
  "invariants": [{ "id": "I1", "kind": "anchor_preserved|role_preserved|order_preserved|modality_preserved", "targets": ["e1", "f1"] }]
}
```

Candidate invariants:

| ID | Invariant | Violation when |
|---|---|---|
| I1 | Anchor preservation | Declared entity anchor absent from KG or retyped |
| I2 | Role preservation | Frame role (actor/target/instrument) inverted in edges |
| I3 | Temporal order | KG causal edge contradicts `temporal_spine` order |
| I4 | Modality preservation | "suspected"/"denied" claim emitted as asserted edge |
| I5 | Provenance closure | KG node/edge without span back-reference to a section |
| I6 | No invention | Edge with no supporting frame or claim |

## 6. Invariant Verifier — placement left open

| Topology | Position | Pros | Cons |
|---|---|---|---|
| T1 On top | After `threat-conflicts`, before persist | Zero risk to proven pipeline; clean ablation | Catches errors late |
| T2 Interleaved | Inside CoT steps + `kb-validate` | Prunes invalid paths early | Touches backbone; harder to compare with ThreatGraph |

Switch point: a single `verifier_mode: "off" | "post" | "inline"` flag so both can be benchmarked against the inherited Pathway B baseline.

## 7. Build roadmap for the fork

1. Rebrand to KIS; initialise memory with §2 constraints.
2. Stage 0 Skeleton Synthesizer (`ksis-synthesize` edge function) + KSIS JSON validator + tests.
3. Skeleton-aware prompt variant of Graph-Native CoT (keep original as control).
4. Invariant Verifier I1–I6 as pure shared module (edge + vitest), `verifier_mode` flag.
5. KG-Bench task: Skeleton-to-Graph Fidelity; ablation off/post/inline on Gold-56.
6. UI: Skeleton viewer + invariant violation panel in KG Construction.
7. Report: KIS vs ThreatGraph comparison (F1, hallucination, latency).

## 8. Kickoff prompt for the forked project

> I have forked this project from LLM Security Insights to build the Knowledge Invariant System. Read `public/reports/knowledge-invariant-system-heritage.md`, initialise project memory and branding, and start roadmap step 2 (Stage 0 Knowledge Skeleton). Keep the Invariant Verifier placement behind the `verifier_mode` flag.
