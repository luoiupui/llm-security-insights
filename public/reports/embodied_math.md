# Embodied Mathematics in ThreatGraph

## Discrete structures, graph-native reasoning, and invariant-preserving knowledge construction

**Project:** LLM Security Insights / ThreatGraph  
**Date:** 9 December 2026  
**Scope:** CTI pipeline; mathematical synthesis grounded in the current source code, with explicitly separate proposals for the future Knowledge Invariant System (KIS).  
**Status:** Documentation only. No model training, pipeline modification, or new experimental run is introduced by this report.

## 1. Executive summary and meaning of “embodied”

The project already embodies mathematics in three observable forms: **discrete representations** (typed entities, directed relations, causal graphs, and hyperedges), **logical predicates** (ontology checks and conflict rules), and **numerical operators** (confidence fusion, temporal decay, and provenance-weighted penalties). Graph-Native CoT instructs a frozen LLM to construct these structures while producing its answer; downstream deterministic functions inspect the resulting graph.

Here, “embodied mathematics” means that mathematical structure is reflected in executable representations, generation instructions, validation, and evaluation—not merely mentioned in explanatory prose. It does **not** mean physical embodied AI, nor does it establish that the LLM contains an identifiable internal knowledge graph. The system can inspect output structures and reported construction traces, but cannot directly observe or prove the model's hidden reasoning topology.

A useful research synthesis is **evidence-preserving constrained graph construction**: map documentary claims into a graph, propagate uncertainty conservatively, and make violations and provenance observable. New equations below formalize this synthesis; they are proposed design specifications, not newly discovered mathematical laws or experimentally validated improvements.

### Evidence labels

| Label | Meaning |
|---|---|
| **E — Executed** | Arithmetic or predicates implemented in inspected source; deployment-wide behavior is not re-tested in this report. |
| **P — Prompt-specified** | Formula or constraint requested of the LLM; not necessarily recomputed or enforced by deterministic code. |
| **D — Derived description** | Mathematical description of existing structures/behavior, not a separate implemented algorithm. |
| **N — New proposal** | Candidate formalization for future work; not implemented or empirically established here. |

## 2. Discrete-mathematical skeleton of the CTI pipeline

### 2.1 A typed, attributed directed multigraph — D

Represent a generated KG as

\[
G=(V,E,\tau_V,\tau_E,c,\pi,t),\qquad E\subseteq V\times\mathcal R\times V.
\tag{1}
\]

Here, \(V\) contains entities/events, \(\mathcal R\) contains relation labels, \(\tau_V\) and \(\tau_E\) describe types, \(c\) assigns confidence, \(\pi\) records evidence/provenance where available, and \(t\) records temporal metadata. Multiple predicates can connect the same entity pair. In code, relations often reference entity names rather than stable canonical identifiers; Equation (1) assumes those references resolve. Missing endpoints and inconsistent aliases therefore remain practical concerns.

Graph construction is not just a set of entities. It adds **direction, type, evidence, and uncertainty** to an assertion. For example, \((\text{malware},\text{exploits},\text{CVE})\) is not interchangeable with its reversal.

### 2.2 Ontology as finite-set membership — E

The baseline ontology check can be represented by

\[
\operatorname{validNode}(v)=
\mathbf1\{\operatorname{type}(v)\in\mathcal T_V
\ \lor\ \operatorname{stixType}(v)\in\mathcal T_V\},
\quad
\operatorname{validEdge}(e)=\mathbf1\{\operatorname{relation}(e)\in\mathcal T_E\}.
\tag{2}
\]

This captures `checkOntologicalCompliance` in `threat-conflicts/index.ts`: it checks allowed vocabularies. Despite richer wording in some descriptions, this function does **not** perform a complete OWL entailment procedure, SHACL validation, or exhaustive subject-type/predicate/object-type compatibility checking.

Ontology membership is a **necessary structural condition**, not a sufficient truth condition: a fabricated malware name can have an allowed type.

### 2.3 Connectivity versus global connectedness — E/D

The baseline orphan test computes

\[
V_{\mathrm{incident}}=\{s:(s,r,o)\in E\}\cup\{o:(s,r,o)\in E\},
\qquad V_{\mathrm{orphan}}=V\setminus V_{\mathrm{incident}}.
\tag{3}
\]

It warns if nodes have no incident relation. This does not establish that the whole KG is one connected component. Two disconnected attack clusters can both pass the orphan check. Retaining this distinction avoids overstating “graph connectivity.”

### 2.4 Causality, cycles, and partial orders — E/D

For a causal subgraph \(G_C=(V_C,E_C)\), an acyclic graph admits a topological order \(\prec\):

\[
(u,v)\in E_C\Rightarrow u\prec v.
\tag{4}
\]

The adaptive C2 rule `ruleR14_cyclicCausality` uses depth-first search with white/gray/black states. Encountering an edge to a gray node identifies a directed cycle; the implementation stops after reporting the first detected cycle. Its graph-traversal cost is \(O(|V_C|+|E_C|)\), apart from cycle-output handling.

The older baseline R5 reciprocal-link check is narrower and order-sensitive; it is not a general cycle detector. C2 supplies the stronger multi-node cycle check. Neither proves causation: temporal precedence and graph acyclicity do not establish a counterfactual causal effect.

### 2.5 Kill-chain stages are a heuristic ordering — E

Let \(\phi(x)\) be the phase index inferred from a cause/effect phrase by `inferPhase`. When both phases are recognized, C2 computes

\[
\Delta_\phi(u,v)=\phi(v)-\phi(u),\qquad
\begin{cases}
\Delta_\phi<0 &: \text{failure: stage inversion},\\
\Delta_\phi\ge3 &: \text{warning: at least two skipped phases},\\
0\le\Delta_\phi<3 &: \text{no stage-jumper violation}.
\end{cases}
\tag{5}
\]

Unknown phases are skipped by this check. Phrase-to-phase mapping is regex-based, not an experimentally learned causal model. Real APT activity can revisit stages or omit documented intermediates; a stage warning is therefore a review signal, not proof of falsehood. The orphan-impact rule checks for intermediate phases anywhere in the submitted causal collection, not necessarily on the same connected attack path.

## 3. Formalizing graph-native CoT and chain-of-inference

### 3.1 Reported construction as graph-state transitions — D/P

The eight-step extraction prompt can be summarized as

\[
G_{k+1}=F_{k,\theta}(G_k,D,\mathcal O),\qquad k=0,\ldots,7,
\quad \theta=\theta_0.
\tag{6}
\]

\(D\) is source text, \(\mathcal O\) the ontology vocabulary, and \(\theta_0\) the frozen LLM. The transitions denote requested reasoning stages, **not eight independently observed neural states or necessarily eight API calls**.

| Prompt step | Mathematical interpretation | Important limit |
|---|---|---|
| Narrative graph seed | Initial triple set \(E_0\) | Seed selection is generative. |
| Ontology-grounded expansion | Typed extension of \(V\) | Membership is requested; later checks inspect output. |
| Predicate inference | Addition of evidenced directed relations | Unsupported inferences can still appear. |
| Temporal construction | Temporal subgraph / ordering relation | Narrative order is not necessarily event order. |
| Causal fusion | Weighted combination of temporal and relational support | Association is not causal identification. |
| Consistency validation | Predicates over generated graph | Prompt self-checks are not formal guarantees. |
| Confidence propagation | Local aggregation over graph neighbors | Model confidence is not calibrated probability. |
| Serialization | Encoding of graph and metadata | A valid encoding can still contain false assertions. |

### 3.2 Prompt-level inference discount — P

The main prompt requests:

\[
(A,\mathrm{uses},B),\ (B,\mathrm{exploits},C)
\Rightarrow (A,\mathrm{indirectly\!\!\!-exploits},C),
\qquad c_{\mathrm{derived}}=0.7c_{\mathrm{parent}}.
\tag{7}
\]

The choice of “parent confidence” for a two-premise inference is not fully specified. This is a prompt heuristic, not a general transitivity axiom of STIX relations. Moreover, `indirectly-exploits` is requested here but is absent from the inspected baseline relation whitelist. Thus an intended inference can trigger an ontology warning—a concrete example of **formalization drift between prompt and validator**.

### 3.3 Two causal-confidence definitions coexist — P

The main Graph-Native CoT prompt asks for

\[
c_C=\min(c_T,c_R)\,w_r,
\tag{8a}
\]

where \(c_T\) and \(c_R\) are temporal and relational confidence. The separate causal-subgraph prompt asks for

\[
c_C=\min(c_u,c_v)\,w_r,
\tag{8b}
\]

where \(c_u,c_v\) are source/target confidence. Both specify

\[
w_{\mathrm{enables}}=0.9,\quad w_{\mathrm{leads\_to}}=0.85,
\quad w_{\mathrm{triggers}}=0.8,\quad w_{\mathrm{precedes}}=0.6.
\]

Equations (8a) and (8b) are not equivalent. A future specification should select a common support definition and recompute it deterministically. `precedes` explicitly means temporal order without proven causation; its score must not be reported as evidence of a causal effect.

### 3.4 Local propagation and observable inference — P/D

For an intermediate node, the main prompt requests an average of incoming-edge confidence times source-node confidence:

\[
c(v)=\frac{1}{|\operatorname{In}(v)|}
\sum_{(u,r,v)\in E}c(u)c(u,r,v),\quad |\operatorname{In}(v)|>0.
\tag{9}
\]

Leaf confidence is direct extraction confidence. Root confidence is described as a weighted sum of paths, but the prompt does not fully specify path weights, normalization, iteration, or treatment of cycles. Equation (9) therefore should not be presented as a complete executed message-passing algorithm.

A **chain-of-inference** is more defensibly represented as an auditable sequence of premises, derived assertions, and evidence references than as proof of a model's hidden CoT. For each derived assertion, record premises and rule identifiers; this is a future audit contract, not a guarantee supplied by free-text reasoning traces.

## 4. Executed numerical mathematics

### 4.1 Global credibility — E

The actual `computeCredibilityScore` arithmetic is

\[
B=\operatorname{round}_{2}\left(0.4\bar c_V+0.3\bar c_E+0.3\rho\right),
\tag{10}
\]

where \(\rho\) is input source reliability. An empty entity list returns zero; an empty relation list contributes \(\bar c_E=0\). This is the operative formula, despite the neighboring comment suggesting a different sum-of-products expression.

Adaptive governance then computes

\[
P_A=\min\left(0.6,\sum_{j\in\mathcal V_A}a_j\omega_j\right),
\qquad
S=\max\left(0,\operatorname{round}_{4}[B(1-P_A)]\right),
\tag{11}
\]

with \(a_j=0.12\) for failure, \(0.05\) otherwise, and provenance weights \(\omega_{\mathrm{expert}}=1\), \(\omega_{\mathrm{adaptive}}=0.7\), \(\omega_{\mathrm{mined}}=0.4\).

**Call-site distinction:** the registry supports expert provenance, but the live penalty receives `adaptive.violations`; baseline expert conflicts are not all included in that penalty. Rule warnings are not universally hard vetoes or automatic graph rewrites.

**Worked arithmetic, not a new experiment:** if \(\bar c_V=0.8\), \(\bar c_E=0.7\), and \(\rho=0.9\), then \(B=0.80\). One adaptive failure and one mined warning give \(P_A=0.12(0.7)+0.05(0.4)=0.104\), so \(S=0.7168\). This is a heuristic score, not a calibrated probability of correctness.

### 4.2 Baseline confidence contradiction — E

R10 warns when

\[
c(e)>0.8\ \land\ [c(u)<0.4\ \lor\ c(v)<0.4].
\tag{12}
\]

It does not enforce the stronger condition \(c(e)\le\min(c(u),c(v))\) for every edge. Missing node-name lookups default to zero in this function.

### 4.3 Evidence fusion and temporal decay — E

`src/lib/fusion/index.ts` implements, after input clamping,

\[
F_{\mathrm{noisy\_or}}(a,b)=1-(1-a)(1-b),\quad
F_{\min}(a,b)=\min(a,b),\quad
F_w(a,b)=\alpha a+(1-\alpha)b.
\tag{13}
\]

Noisy-OR has a probabilistic interpretation only under appropriate assumptions about evidence/support events; correlated duplicate sources can inflate support. Minimum fusion is conservative, while weighted fusion interpolates between sources. None is Dempster–Shafer fusion; D-S remains a separate proposed extension in the project documentation.

For valid nonnegative ages, freshness is

\[
f(\Delta t;h)=\max(0.05,\min(1,2^{-\Delta t/h})),
\quad c_{\mathrm{fresh}}=\operatorname{clamp}_{[0,1]}[c\,f].
\tag{14}
\]

Client half-lives are 30 days for IP/domain, 180 for hash, and 365 for TTP. **Implementation difference:** the client treats negative age as zero and invalid parameters as fully fresh; the inline conflict-function helper returns zero for negative/invalid age or nonpositive half-life. Equation (14) describes their shared valid-input domain, not identical edge-case behavior.

### 4.4 Novelty as distributional deviation — E

C4 uses historical **relation-label counts**, not learned embedding distances:

\[
\mu=\frac1m\sum_i n_i,\quad
s=\sqrt{\frac1m\sum_i(n_i-\mu)^2},\quad
z_r=\frac{n_r-\mu}{s'},\quad s'=\begin{cases}s&s>0\\1&s=0.\end{cases}
\tag{15}
\]

With at least three historical labels, it warns when \(z_r<-\sigma\) (default \(\sigma=3\)) or \(n_r=0\). This is a novelty-review heuristic, not a significance test based on a validated normal model. A new relation may be useful novelty rather than hallucination; a familiar label may still express a fabricated fact.

### 4.5 Dirty-data filtering as Boolean selection — E

L1 combines identifier hygiene, ontology membership, and KB-flagged-name exclusions. L2 drops an entity when

\[
\operatorname{drop}_{L2}(v)=
[c(v)<0.4]\ \lor\
[\operatorname{actor}(v)\land\rho\le0.5\land d_N(v)\le1\land c(v)<0.6],
\tag{16}
\]

where \(d_N\) counts relation-endpoint appearances after name normalization. The code does **not** multiply confidence by source reliability before applying the first threshold, despite a comment suggesting reliability weighting. Benign infrastructure allowlists are heuristic filters, not proof that allowed infrastructure cannot be abused.

## 5. Hypergraphs: retaining n-ary event structure

### 5.1 Incidence rather than only adjacency — D

A hypergraph \(H=(V,\mathcal H)\) can preserve an event involving actor, malware, vulnerability, target, and temporal qualifiers:

\[
M_{vh}=\mathbf1\{v\in h\},\qquad h\in\mathcal H.
\tag{17}
\]

\(M\) is an incidence-matrix description; the project stores participant arrays, not a trained hypergraph neural network. Decomposing one event into binary edges can lose which participants belonged to the same event and which qualifiers applied jointly. Different hyperedge groupings can have identical pairwise projections, making that projection non-injective.

### 5.2 Existing hyperedge rules and their limits — E

The inspected client hyperedge rules implement:

- **R14:** flag different structural qualifier values among hyperedges sharing a member node.
- **R15:** flag an array-valued qualifier containing more than one distinct normalized value.
- **R16:** compare participant-name tokens of length at least three with the normalized passage; a token-hit ratio below 0.5 indicates missing support. Explicitly inferred participants are exempt. Missing support for at least half the participants escalates the summary to failure.

The returned rejected-ID set includes hard failures from R14/R15, not R16. A returned rejection list is not itself proof that every downstream persistence path removes those hyperedges.

**Important limitation:** a shared actor or malware does not imply the same event. R14 can therefore flag legitimate repeated use across dates/campaigns. The stronger future invariant should compare event identity, not merely shared entity membership. These Pathway C R14–R16 identifiers are separate from adaptive C2/C4 rules carrying similar numbers; cite rule family plus identifier.

## 6. New mathematical proposals for the Knowledge Invariant System

The following equations are proposed specifications, not current pipeline algorithms. Their novelty is potentially in the **integrated engineering and evaluation arrangement**, not in inventing graph homomorphisms, constrained optimization, or formal verification.

### 6.1 A document-to-graph preservation map — N

Let a skeleton be

\[
K=(A,F,T,Q,\Pi),
\]

with entity anchors \(A\), event frames \(F\), temporal assertions \(T\), modality-tagged claims \(Q\), and provenance \(\Pi\). Define a partial alignment map \(\psi:K\rightharpoonup G\). For supported relation-bearing assertions,

\[
(a,r,b)\in K\Rightarrow
(\psi(a),r',\psi(b))\in G,
\qquad r'\in\operatorname{SemEq}(r).
\tag{18}
\]

This is a typed relation-preservation contract, inspired by graph homomorphisms but extended to roles and modality. Not every source mention must become a node; anchors must explicitly distinguish required factual content from irrelevant, denied, or quoted content. Missing mappings are measured rather than silently assumed.

### 6.2 Invariant-preserving graph construction — N

Define a feasible set

\[
\mathcal F(K)=\{G:I_j(K,G)=1\ \forall j\in\mathcal I_{\mathrm{hard}}\}.
\tag{19}
\]

A candidate construction objective is

\[
G^*=\arg\max_{G\in\mathcal F(K)}
\left[\sum_{q\in\operatorname{Claims}(G)}s(q,D)
-\lambda_U U(G,K)-\lambda_S\sum_{j\in\mathcal I_{\mathrm{soft}}}w_jv_j(K,G)\right].
\tag{20}
\]

Here \(s\) is evidence support, \(U\) penalizes unsupported assertions, and \(v_j\) measures soft violations. This is **inference-time constrained selection**, not optimization of LLM parameters. There is no current solver implementing Equation (20); support functions, weights, and search strategy need specification and testing.

### 6.3 Provenance closure with explicitly marked derivations — N

For each emitted claim \(q\), require

\[
I_{\mathrm{prov}}(q)=
\mathbf1\{\pi(q)\ne\varnothing\ \lor\
[q\text{ is marked derived}\land\operatorname{Prem}(q)\ne\varnothing
\land\forall p\in\operatorname{Prem}(q),I_{\mathrm{prov}}(p)=1]\}.
\tag{21}
\]

Acyclic premise dependencies are required to avoid circular self-support. Evidence-span presence is not semantic entailment; the verifier must still check whether evidence supports the claim. This contract formalizes an observable chain-of-inference without claiming access to hidden model reasoning.

### 6.4 Conservative confidence over an inference path — N

For \(p=(e_1,\ldots,e_\ell)\), propose

\[
c_p=\left(\min_i c(e_i)\right)\gamma^{\ell-1},\qquad 0<\gamma\le1.
\tag{22}
\]

This guarantees \(c_p\le\min_i c(e_i)\); additional uncertain inference hops do not strengthen a path. Choosing \(\gamma=0.7\) would reuse the prompt's discount as an initial hypothesis, not as an empirically justified optimum. Multi-path aggregation must account for shared evidence rather than blindly apply noisy-OR.

### 6.5 Temporal and epistemic preservation — N

For timestamp intervals \([l_u,h_u]\), \([l_v,h_v]\), a causal direction is definitely contradicted when \(l_u>h_v\). Overlapping intervals should be “undetermined,” not automatically inverted.

For modality, let \(m_K(q)\) identify asserted, suspected, or denied content. Require

\[
I_{\mathrm{mod}}(q)=\mathbf1\{m_G(\psi(q))\text{ preserves }m_K(q)\},
\qquad c_G(\psi(q))\le b[m_K(q)].
\tag{23}
\]

Confidence caps \(b\) require a declared policy and calibration. Denial should be represented as a negative claim or explicit modality—not encoded merely as a low-confidence positive fact. These are proposed upgrades beyond vocabulary checks.

### 6.6 Repair as minimal evidence-preserving change — N

Given candidate \(G_0\), propose

\[
G_{\mathrm{repair}}=\arg\min_{G\in\mathcal F(K)}
\left[\alpha|E_G\triangle E_{G_0}|+
\beta|V_G\triangle V_{G_0}|+
\eta L_{\mathrm{supported}}(G_0,G)\right].
\tag{24}
\]

The symmetric difference counts edits; the final term penalizes loss of supported facts. This discourages “repair by deleting everything.” An inconsistent skeleton may make \(\mathcal F(K)\) empty; the system must report abstention or source conflict rather than invent a feasible answer. Post-pipeline versus inline verifier placement remains undecided, as specified in the KIS heritage document.

## 7. Proposed architecture and verification workflow

```mermaid
flowchart TD
    D[CTI document and source metadata] --> P[Current preprocessing and retrieval]
    P --> L[Frozen LLM: graph-native construction prompt]
    L --> G[Candidate triples and causal subgraph]
    G --> B[Current KB and ontology checks]
    B --> R[Current expert rules and adaptive C1-C4]
    R --> O[Current attribution and KG output]
    D -. proposed .-> K[KSIS skeleton: anchors, frames, time, modality]
    K -. proposed guidance .-> L
    K -. preservation contract .-> V[Proposed invariant verifier]
    R -. candidate post placement .-> V
    V -. accepted or explicitly abstained .-> O
    V -. bounded repair with audit record .-> G
```

Dashed paths are future work; the diagram does not claim that KIS already runs in the parent project. An inline verifier could instead participate during generation, but that topology requires separate evaluation.

1. Freeze document set, model/prompt version, ontology vocabulary, enabled rule families, and historical context.
2. Evaluate the current baseline without skeleton/verifier changes.
3. Add skeleton guidance, then post verification, and finally an inline alternative if justified.
4. Record supported facts preserved, unsupported claims admitted, invariant violations, abstentions, latency, and cost.
5. Compare paired outputs on the same independently labeled cases; report uncertainty and error examples, not only average F1.

## 8. Evaluation mathematics and limits on conclusions

### 8.1 Current set-based graph scoring — E

KG-Bench normalizes case/punctuation, deduplicates triples, and computes

\[
TP=|P\cap Y|,\quad FP=|P\setminus Y|,\quad FN=|Y\setminus P|,
\quad F_1=\frac{2\,\mathrm{precision}\,\mathrm{recall}}
{\mathrm{precision}+\mathrm{recall}}.
\tag{25}
\]

Precision is \(TP/|P|\), recall \(TP/|Y|\); the inspected triple scorer returns zero for the corresponding empty denominators and zero F1 if precision plus recall is zero. Set matching is not full semantic equivalence. Its ontology-conformance scorer reports a membership fraction as an F1 proxy, not independent recall against a gold graph.

### 8.2 Proposed invariant metrics — N

Let \(\mathcal J_i\) be the applicable invariants for document \(i\). Define

\[
\operatorname{IIR}=
\frac{\sum_i\sum_{j\in\mathcal J_i}\mathbf1\{I_j(K_i,G_i)=1\}}
{\sum_i|\mathcal J_i|},
\quad
\operatorname{AnchorRecall}=
\frac{\#\text{required supported anchors preserved}}
{\#\text{required supported anchors}}.
\tag{26}
\]

Undefined denominators must be reported as not applicable. Report invariant applicability, coverage, abstention, and fact recall alongside IIR; otherwise an empty or overly pruned graph can look artificially safe. Distinguish validator pass rates from independent factual accuracy.

### 8.3 Corpus and evidence discipline

- **Gold-56:** independent labeled CTI evaluation cases; not training examples or few-shot prompt exemplars.
- **GoldAug-CTI v1:** 336 total items comprising originals and related variants; not 336 independent labels. Confidence intervals/splits should respect original-case clusters.
- **N1K:** an unlabeled scale-evaluation track; its name/target must not be substituted for the number actually processed in a given run.
- Unlabeled corpora cannot yield strict relation F1 or attack-chain recall without an independently specified reference set. KB rejection and heuristic coverage are proxies with different denominators.
- This source inspection did not establish a reproducible numerator, denominator, or evaluator for the previously discussed **0.82 KEV-chain recall** or **1.8%** value. They are therefore not used here as verified evidence. Kill-chain plausibility checks alone do not calculate recall.
- No new scores, performance measurements, or mathematical superiority claims are generated by this document.

An evaluation document can pass through a frozen pipeline as test input without training the model. Retrieval context is also not gradient training, but test-label leakage must still be prevented. The CTI model parameters remain \(\theta_0\); simulation-only training labs are outside this scope.

## 9. Mathematical insights and defensible research contributions

| Perspective | Insight grounded in the project | Upgrade / caution |
|---|---|---|
| Discrete mathematics | Typed directed relations encode direction and role beyond entity lists. | Canonical identifiers and role-aware compatibility need stronger guarantees. |
| Order theory | Causal acyclicity supports a partial order; phase order supplies a heuristic prior. | Real attack behavior is not a universally strict kill-chain sequence. |
| Mathematical logic | Rules are predicates producing observable pass/warn/fail results. | Passing finite rules does not imply truth or complete ontology consistency. |
| Hypergraph theory | Event membership retains n-ary grouping lost by binary projection. | Compare event identity; shared entities alone do not imply shared events. |
| Uncertainty mathematics | Minimum, weighted fusion, decay, and bounded penalties provide explicit policies. | Confidence scores lack demonstrated probability calibration. |
| Formal methods | Skeleton-to-graph contracts could connect inputs, inference records, and outputs. | Proposed contracts need a verifier, applicability rules, and measured coverage. |
| Optimization | Minimal-edit constrained repair can trade validity against evidence retention. | Feasibility, solver cost, and abstention remain open. |
| Statistics | Paired labeled evaluation separates correctness from structural proxies. | Augmentation dependence and unlabeled corpora limit claims. |

The strongest defensible prospective contribution is **a provenance-aware, invariant-preserving interface between document structure and graph construction**, evaluated against the existing frozen-model baseline. It is not evidence that a latent KG has been discovered inside the LLM, that causal effects have been identified, or that existing mathematical operators are novel.

## 10. Source-to-equation audit map

| Source | Equations / content | Status |
|---|---|---|
| `supabase/functions/threat-extract/index.ts`, `GRAPH_NATIVE_COT_PROMPT` | (6)–(9), eight requested stages, transitive discount | P/D |
| Same file, `CAUSAL_SUBGRAPH_PROMPT` | (8b), causal type weights | P |
| `supabase/functions/threat-conflicts/index.ts` | (2), (3), (10)–(12), inline freshness differences | E |
| `supabase/functions/_shared/rules/registry.ts` | (11), enabled layers and provenance weights | E |
| `supabase/functions/_shared/rules/killchain.ts` | (4), (5), DFS cycle detection and phase heuristic | E/D |
| `supabase/functions/_shared/rules/anomaly.ts` | (15), count-based novelty warning | E |
| `supabase/functions/_shared/osint-filters.ts` | (16), Boolean L1/L2 filtering | E |
| `src/lib/fusion/index.ts` | (13), (14), fusion and decay | E |
| `src/lib/conflicts/hyperedge-rules.ts` | (17) and client hyperedge-validation discussion | E/D |
| `src/lib/kg-bench/scorers.ts` | (25), normalized set matching | E |
| `public/reports/knowledge-invariant-system-heritage.md` | KSIS/KIS inheritance, proposed invariants, open placement choice | Design context |
| This report | (18)–(24), (26) | N; not implemented |

## Conclusion

ThreatGraph already provides a mathematical foundation in discrete graphs, logical checks, heuristic uncertainty arithmetic, and graph evaluation. Its graph-native prompt makes these structures explicit during generation, while external validators inspect observable output. The next meaningful step is not to assert stronger hidden-model reasoning, but to **make document-to-graph preservation and inference provenance executable, versioned, and independently testable**. The proposed equations offer that formalization without changing the current zero-shot CTI pipeline or prematurely deciding where the future invariant verifier should sit.
