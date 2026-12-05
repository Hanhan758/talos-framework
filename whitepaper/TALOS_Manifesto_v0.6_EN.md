# TALOS Manifesto v0.6

**Status:** Final framework text

**Version:** 0.6

**Date:** 2026-12-05

**Author:** External Brain Player (外脑玩家)

**License:** CC BY-SA 4.0

## Abstract

TALOS focuses on data management and practical language-model use for individuals and businesses. It provides context organization, collaboration rules, learning paths and scenario solutions that help users turn information and goals into useful results. Users choose their models, tools and level of AI involvement, while retaining key decisions.

This framework explains who owns data and facts, how work advances, how evidence is verified across explicit levels, and how different hosts and agents share rules while retaining data ownership. Finalizing the framework does not establish that the complete first software release or all applications have passed real-user acceptance.

The v0.4 eight-layer context model and the v0.5 operational architecture remain in effect: TALOS is the parent system, TALOS System is the control plane, lili is the daily portfolio hub, specialized applications own domain facts and execution, and shared capabilities provide state, evidence, guards, adapters and visual runtimes. Building on this foundation, v0.6 codifies three mechanisms validated in recent practice: **multi-host decoupling**, **a unified cross-AI entry with a proposal confirmation loop**, and **a four-level verification evidence model**.

![TALOS v0.6 Architecture](../assets/readme/talos-v0.6-architecture.png)

---

## 1. Three Complementary Levels

### Context theory

Identity and values, goals and strategy, preferences and style, experience and decisions, active projects, samples and templates, workflows and automation, and boundaries and permissions form the eight context layers. They answer what an agent should understand.

### Product data

Product data separates user-owned content, a managed system surface and a local private machine layer. Existing superbrain deployment packages and plugins provide implementation references for the first release. Users own their primary text and business data. Upgrades may change the managed surface only; they must be previewable, verifiable and reversible, and must never silently overwrite user content.

### Operational control

Every managed project has a goal, one `active outcome`, one `mainline`, decisions, evidence, `blockers`, a `checkpoint`, authorization boundaries and one next action. State writes bind an expected `revision` and fail closed on conflict, missing evidence or unclear authority.

| Level | Core Question | Current Primary Carriers (Evolving by Release) |
| :--- | :--- | :--- |
| **Context theory** | What agents should understand and which decisions stay human | `talos-framework` (manifesto, minimal template and collaboration rules) |
| **Product data** | Where materials, indexes, state and evidence live | Superbrain knowledge-base packages (`talos-superbrain-releases`) and local vaults |
| **Operational control** | How tools and hosts read, propose and hand off under control | `TALOS System` control plane, unified cross-AI entry and host plugins/workbenches |

---

## 2. System and Application Ownership

- **TALOS**: the single system identity and parent product.
- **TALOS System**: owns `portfolio`, project state, `revision`, evidence and integration contracts.
- **lili**: reads, explains, compares and drills down without creating a second set of project facts.
- **Specialized applications & host plugins**: own their scenario data, workflows, executors, receipts and recovery.
- **Shared capabilities**: provide stable `schema`, `guard`, `adapter` or `visual runtime` components without owning business facts.

A project may be active without being an independent product line; an application or host may display project summaries without owning project state.

---

## 3. Single Source of Truth and Traceable Derivation

Authoritative facts, derived indexes, caches and UI projections must stay separate. Every cross-application projection should carry its source, `revision`, observation time, freshness, evidence status and failure reason. Caches may be deleted and rebuilt, and must never overwrite authoritative facts.

Manual ad-hoc edits to core ledgers (`portfolio`, `state`, and generated views) from multiple clients are prohibited; state transitions must go through controlled entry points. When authoritative sources conflict, the conflict must be surfaced explicitly for owner adjudication rather than silently picking a side.

Unknowns must be displayed as unknown.

---

## 4. Multi-Host Decoupling: Separating Core Context from Interaction Surfaces

TALOS is not bound to a single editor, desktop shell or model client. Obsidian vaults, DeepSeek Harness (DSH) plugins, standalone desktop launchers (such as the Antigravity workbench), and terminal coding agents (such as Claude Code and Codex CLI) are all **replaceable host surfaces**, not the sole owners of user context.

Decoupling follows three boundaries:

1. **Hosts own scenario interaction**: whiteboards, voice transcription, dashboards, theming and local tool ergonomics belong to each host.
2. **Core context stays plain-text and contractual**: goals, project focus, decisions, evidence and authorization rules live in portable Markdown and JSON contracts rather than proprietary host databases.
3. **Host turnover preserves mainline continuity**: when an earlier interface is retired (such as archived dashboards) or new scenario plugins ship (such as the DSH plugin suites), user data ownership and project history remain unbroken.

---

## 5. Unified Cross-AI Entry and Proposal Loop

The primary risk in multi-agent, multi-client collaboration is not reasoning capability, but **state drift and write conflicts caused by competing writers**.

v0.6 operationalizes the v0.5 `canonical writer` rule as a four-step loop:

`Unified Read Entry → Structured Proposal → Control-Plane Approval & Commit → Cross-Client Readback`

1. **Unified read entry**: different AI clients read the same `portfolio`, current focus, decision history and next action through a single contract, eliminating context gaps when switching tools.
2. **Changes arrive as proposals**: non-authoritative executors do not mutate core ledgers directly; status updates, milestone progress or revisions are submitted as structured `Proposals` with change summaries and evidence.
3. **Control-plane approval & commit**: only the authoritative writer commits changes after verifying evidence, expected `revision` and authorization boundaries.
4. **Cross-client readback**: once committed, another client immediately reads back the updated authoritative state and continues from the last confirmed decision.

Model majority votes cannot replace tests and reproducible evidence. Budgets, retries and rework rounds must have hard caps; execution must halt safely when ownership is lost or remote outcomes are uncertain.

> **Current validation boundary**: unified entry v1 has been validated locally across Claude Code and Codex CLI for shared reads and for the loop "Codex CLI submits a progress proposal → control plane confirms → Claude Code reads back the update." Routine daily adoption across additional clients remains under staged verification and is not claimed as complete.

---

## 6. Controlled Actions, Local-First and Least Privilege

### Controlled action chain

Cross-application and high-impact actions follow:

`Action Intent → Impact Preview → Approval → Owning App Execution → Receipt → Reconciliation`

- An `Intent` binds target, parameter summary, `expected revision`, expiration and idempotency key.
- `Approval` authorizes only that specific `Intent`, never a permanent blanket permission.
- A `Receipt` records before/after `revision`, outcome, evidence and recovery path; when a receipt is missing or ambiguous, automatic retry is forbidden and reconciliation is required.

### Local-first and isolation boundaries

Local-first does not mean never connecting to a network; it means every network access must be visible, scoped and revocable. External reads state destination, data classes sent, credential involvement and confirmation rules.

Private prose, identity profiles, confidential notes, local absolute paths and credentials must never enter public repositories or public evidence. Public methodology and private context hubs must remain physically separated at the repository and storage level. Publishing, permission changes, protected-branch merges, external commitments and irreversible deletions always remain independent authorization gates.

---

## 7. Verification Evidence Levels and Honest Delivery

A recurring failure mode in AI-assisted work is **equating a local demo with user-ready software**. To prevent ambiguity, TALOS defines four non-interchangeable evidence levels:

| Level | Name | Scope Covered | What It Cannot Substitute For |
| :--- | :--- | :--- | :--- |
| **L1** | **Simulation & Static Checks** | Reasoning walkthroughs, schema validation, link checks, linting | Cannot prove runtime correctness |
| **L2** | **Automated Tests** | Unit tests, integration scripts, repository consistency checks | Cannot replace real installation or UI behavior |
| **L3** | **Local Baseline Verification** | Developer-machine runs on real materials for setup, migration or cross-client readback | Cannot represent a first-time user's clean environment |
| **L4** | **Real-User Acceptance** | End-to-end validation by independent new users from install to real task completion | The only basis for claiming first-release end-to-end readiness |

Delivery follows two strict rules:
- **Explicit level labeling**: launching an app does not equal business health; passing L2 tests does not equal L4 user verification; completing a build does not equal a release.
- **Unrun checks are reported as unverified**: any check not actually executed must be stated plainly as "not run" or "pending verification." Fabricating pass results is strictly prohibited.

---

## 8. Context Lifecycle

TALOS retains its five-stage lifecycle:

**Write → Retrieve → Compress → Audit → Recycle**

- **Write**: place facts, decisions, evidence and sources in their designated locations.
- **Retrieve**: load the minimum sufficient context for the current task to protect signal-to-noise ratio.
- **Compress**: distill repeated records into stable patterns, rules or templates.
- **Audit**: keep humans in charge of reviewing recommendations, permissions, evidence levels and major conclusions.
- **Recycle**: move expired material into read-only, recoverable archives rather than unverified deletion; public historical repositories and documents follow an **archive-without-breaking-links** rule with top-of-page redirection banners.

---

## 9. Minimal Implementation

A minimal TALOS requires no database, plugins or complex apps. A portable plain-text folder is enough to start, containing four foundational elements:

1. **Tool-neutral collaboration entry**: `AGENTS.md` (with optional client compatibility pointers) defining read-only, reversible and high-risk boundaries.
2. **Identity and content buckets**: `Identity/` files for preferences and boundaries, plus the six content folders (`Inbox / Journal / Insights / Materials / Projects / Archive`).
3. **Minimal project state**: a concise state file recording the active outcome, confirmed decisions and a single explicit next action.
4. **Minimal verification record**: a handoff checklist stating what changed, which evidence level (L1–L4) was verified, and what remains unverified.

Introduce `portfolio`, `state`, `evidence`, `checkpoint`, `manifest`, `projection` and `receipt` only as project count, host count and cross-AI frequency grow. Complexity must be earned by real outcomes.

---

## 10. From v0.5 to v0.6

v0.6 preserves the v0.4 eight-layer model and v0.5 operational architecture while codifying three months of engineering evidence:

- **From a single note-app frame to multi-host decoupling**: explicitly defining Obsidian, DSH plugins, desktop workbenches and CLIs as replaceable hosts over plain-text context contracts.
- **From conceptual multi-agent rules to a unified cross-AI entry and proposal loop**: capturing the verified "read → propose → approve → readback" workflow.
- **Elevating verification honesty into a four-level evidence model (L1–L4)**: drawing a hard line between static checks, automated tests, local baselines and real-user acceptance.
- **Closing the minimal-template loop and archival discipline**: adding minimal state and verification samples and formalizing archive-without-breaking-links governance.

---

## 11. Product Direction, Openness and Version Boundaries

### Current focus and component lineage

Current product work centers on the **Superbrain knowledge-base framework package** (distributed via `talos-superbrain-releases`). Earlier standalone explorations (`talos-dashboard`, `talos-agent-os`) are archived with redirection; the earlier `talos-plugin` is consolidated into the Superbrain mainline per portfolio planning; scenario extensions evolve in dedicated lines such as the public DSH plugin monorepo (`talos-dsh-plugins`) and standalone desktop utilities (`talos-antigravity-workbench`).

### Stage and acceptance scope

- Single-user local workflows for individuals and employees are the active stage; team collaboration, hosted services and `TALOS World` belong to later stages.
- Current test builds (such as `candidate.22`) have L3 verification on test materials for creation, onboarding and migration, while double-click launch, full Obsidian UI flows and first-time user end-to-end journeys still require L4 acceptance. Refer to `docs/agent-os/status.md` and each component's release notes for exact status.

### Openness, licensing and citation

The ecosystem maintains three licensing layers: foundational methodology and framework texts under **CC BY-SA 4.0**; companion tools and plugins under open-source licenses (such as MIT) or personal non-commercial learning licenses; and advanced implementations or professional services under separate commercial terms. Each repository's root `LICENSE` governs its contents.

This document is the TALOS Framework `v0.6` final framework text defining methodology and operational rules; it is not a claim that all software capabilities have passed L4 acceptance. Published `v0.4` and `v0.5` texts, tags and historical paths remain unchanged. When citing this edition, reference version `0.6`, date `2026-12-05` and the corresponding GitHub release entry.
