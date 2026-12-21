# TALOS Manifesto v0.7

**Subtitle:** A Local-First Personal Cognitive & Agent Collaboration System

**Status:** Final framework text

**Version:** 0.7

**Date:** 2026-12-21

**Author:** Haaper (外脑玩家)

**License:** CC BY-SA 4.0

## Abstract

Starting as a personal context manual, TALOS has evolved through continuous engineering practice in the second half of 2026 into a **Local-First Personal Cognitive & Agent Collaboration System**.

Earlier versions (v0.3–v0.4) addressed the **context vacuum**—where every new AI session starts with amnesia. Version 0.5 established multi-application state ownership and controlled execution discipline. Version 0.6 codified multi-host decoupling, the cross-AI proposal loop, and the four-tier verification evidence model (L1–L4). Building on these foundations, Version 0.7 addresses the second core bottleneck exposed when agents enter real engineering workflows: **when models generate and modify artifacts far faster than humans can read, how can a person provide continuity to AI without degenerating into a rubber-stamp approver, preserving cognitive boundaries, comprehension bandwidth, and local machine safety?**

The v0.4 eight-layer context model, v0.5 single-source-of-truth and controlled-action principles, and v0.6 multi-host decoupling and L1–L4 evidence discipline remain in effect. Version 0.7 organizes the ecosystem into a **four-layer collaborative stack**: Memory & Knowledge, Cognitive Boundary & Control Plane, Multi-Agent Orchestration, and Comprehension Bandwidth & Runtime Environment. Finalizing this framework defines the responsibilities and protocols across layers; it does not claim that every independent component has been merged into a single installer or completed L4 external user acceptance.

---

## 1. From One-Way Context Feeding to Bidirectional Cognitive Alignment

Long-term human-agent collaboration faces two bottlenecks running in opposite directions:

1. **Context Vacuum on the AI Side (Insufficient Human → AI Bandwidth)**: Identity, goals, preferences, prior decisions, and project history scatter across isolated chat windows. Without a portable local context protocol, switching models or opening a new session resets collaboration to zero.
2. **Cognitive Deficit on the Human Side (Insufficient AI → Human Bandwidth)**: When agents modify a dozen files in minutes or introduce unfamiliar architectural abstractions, raw text streams exceed immediate human review capacity. If a system neither distinguishes between domains the user truly masters and domains merely delegated to AI, nor provides high-bandwidth visual surfaces for review, human approval becomes purely nominal.

In v0.7, the core thesis of TALOS expands into two complementary commitments:

- **Toward Agents**: Do not fine-tune a single model to mimic you; maintain an open, auditable local protocol so heterogeneous models can read your accumulated work within authorized bounds and pick up where the last decision left off.
- **Toward Humans**: Do not surrender judgment to opaque automation; combine boundary gates, multi-model adversarial cross-review, visual comprehension stages, and architectural literacy so human attention stays focused on genuine decision watersheds.

The historical backronym *Trusted AI Life Operating System* remains preserved in earlier white papers. Beginning with v0.7, TALOS moves beyond generic life logging to focus on **verifiable personal knowledge accumulation, cognitive boundary guardianship, and real engineering and creative delivery**.

---

## 2. The Four-Layer TALOS Stack

To resolve both bottlenecks, public tools and internal runtime organs in the TALOS ecosystem map into four orthogonal layers. Users do not need to install every component at once; a minimal setup still begins with a portable folder and basic templates.

### 2.1 Memory & Knowledge Substrate

Answers **where primary sources live, how memory consolidates, and how multiple AI hosts share context** through a dual-mode design:

- **Human-Facing Visual Knowledge Suite (TalosBrain / TALOS for Obsidian)**: Evolving from earlier test bundles into the cross-platform `TalosBrain` suite, built around local Markdown directories, standard templates, a bionic maintenance engine, and an Obsidian cockpit plugin. It supports one-line deployment on macOS, Windows, and Linux with non-destructive in-place upgrades, ensuring users can organize, search, and trace original sources even offline or without model API keys.
- **Agent-Native Headless Memory Kernel (Noos, internal runtime module)**: Runs directly inside MCP-capable desktop AI hosts backed by local SQLite (WAL, FTS5, and content-addressed storage). It provides on-demand profile views, multi-hop semantic graph traversal, conversational sleep metabolism, online hot backups, and reverse commit rollbacks. Routine channels enforce physical air-gaps against high-sensitivity archives (`sanctum`) to prevent accidental disclosure.

### 2.2 Cognitive Boundary & Control Plane

Answers **who owns project truth, which actions must halt, and whether the human actually understands the change**.

- **Project Control Plane (TALOS System)**: Extends `portfolio` and `state-v3` governance. Every managed project maintains a single `active outcome`, one `mainline`, `expected revision` locks, verification evidence, and fail-closed conflict handling so concurrent agents cannot corrupt project ledgers.
- **Cognitive Boundary & Blind-Spot Delivery Gate (Horos · 知界, internal runtime module)**: Physically separates human mastery (`human_mastery`) from AI execution fluency (`agent_myelin`) onto orthogonal axes. Ten successful AI runs do not prove human comprehension. Changes touching human blind spots or high-risk delivery boundaries require non-empty verification assertions and out-of-band human sign-off, rejecting agent self-approval (`ERR_SELF_APPROVAL_FORBIDDEN`) at the server boundary.

### 2.3 Multi-Agent Orchestration

Answers **how multiple models collaborate without groupthink, sycophancy, or workspace collisions**.

- **Multi-Terminal Collaborative Decision Desktop (TALOS GEB · 集异璧, preview in preparation)**: Built on a native lightweight daemon connecting heterogeneous CLIs and protocols (Claude Code, Codex, Gemini / Antigravity, DeepSeek Harness, etc.), enforcing a **two-round roundtable protocol**:
  1. **Round 1 Parallel Blind Review**: Isolates inputs across models so later speakers do not conform to earlier framing.
  2. **Round 2 Adversarial Cross-Check**: Verifies cited file paths and line ranges against the real filesystem to filter ungrounded claims.
  3. **Human Sign-Off & Isolated Execution**: Pauses at `awaiting_human` to produce an explicit Roundtable Resolution before spawning isolated Git Worktrees for write execution, enforcing read-only versus workspace-write separation at the process argument level.

### 2.4 Comprehension Bandwidth & Runtime Environment

Answers **how humans grasp complex mechanisms faster and keep local machines clean under heavy agent workloads**.

- **Multimodal Comprehension Stage (Olili, internal host plugin)**: Expands desktop AI sidebars across a four-level comprehension ladder—controlled concise prose (L1), deterministic zero-overlap diagrams and incremental knowledge graphs (L2), sandboxed interactive micro-widgets (L3), and step-by-step focus animations (L4)—allowing users to click visual elements for targeted follow-up questions.
- **Human Controller Architectural Literacy (ArchPilot open guide)**: Tools cannot replace human judgment prerequisites. Using the sanitized `TALOS-Lite` six-block reference model, plain-language glossary, and ten-question review checklist, ArchPilot trains non-specialists to audit AI architectural proposals.
- **Local Machine & Host Stewardship (TALOS Orbit / Antigravity Desktop Workbench / DSH Plugins)**: Heavy AI and polyglot development accumulates tens of gigabytes of caches alongside irreplaceable local model weights, memory databases, and chat transcripts. `TALOS Orbit` uses a native single-binary SwiftUI + Rust engine to distinguish rebuildable caches from protected AI assets via signed plans and Trash-recoverable cleanup. Host workbenches and vertical plugin suites provide bilingual themes, context quota monitors, and voice-driven teaching whiteboards inside their respective clients.

---

## 3. Edge-Cloud Sovereignty and Tiered Confidentiality

Version 0.7 translates local-first principles into enforceable storage and routing rules:

1. **Heterogeneous Edge-Cloud Division (Sovereign Dual-Brain reference architecture, integrated into `TalosBrain`)**: Primary personal documents, long-term memory indexes, operational ledgers, and privacy scrubbing stay local; frontier cloud models are invoked only on bounded task slices with sanitized context.
2. **Four Confidentiality Tiers and Air-Gapped Gates**: Public materials (`PUBLIC`), internal collaboration state, personal private memory (`PRIVATE`), and confidential client or sensitive records (`CONFIDENTIAL / sanctum`) live in physically separated databases or directories. High-sensitivity stores remain disabled by default and mount only per explicit session approval.
3. **Zero Silent Overwrites**: Directory upgrades, plugin updates, and storage cleanups touching user-owned areas must generate an impact preview or backup snapshot first, preserving a deterministic recovery path.

---

## 4. Verification Honesty and Maturity Matrix

Grouping components into the four-layer stack does not imply uniform maturity. Applying the v0.6 L1–L4 evidence model (L1 static/mock → L2 automated unit & contract gates → L3 real host & local execution → L4 real user acceptance), ecosystem components stand at distinct stages:

- **Public Concepts, Reference Architecture & Curriculum**: `talos-framework` and `ArchPilot v1.0` are publicly released.
- **L2/L3 Daily Dogfooding & Internal Prototypes (Private Repositories)**: `Noos`, `Horos`, `Olili`, and `TALOS GEB` run continuously in the author's local production workflow with contract test suites, not yet packaged for general external distribution.
- **L3 Public Release Candidates & Open Packages**: `TalosBrain v1.2.0`, `TALOS Plugin v0.4.22`, `TALOS Orbit v2.5.1`, `TALOS Antigravity Workbench`, `TALOS DSH Plugins`, and `GitHub Recap Video Skill` provide installers, prebuilt bundles, or source repositories on GitHub with explicit platform scope and known limitations.
- **L4 Independent External User Acceptance**: Advancing progressively via Haaper Starlink Lab community missions and isolated UAT vault testing for the unified dual-core suite. L1–L3 engineering records are never represented as completed L4 acceptance.

---

## 5. From Personal Toolkit to Open Co-Building Lab

Rather than building a monolithic closed platform, TALOS advances through **open protocols and starter packages, milestone-unlocked community co-building, and specialized desktop tools**:

- **Zero-Barrier Minimal Entry**: Anyone can adopt the methodology with plain folders, Markdown, and `AGENTS.md` (see `template/minimal-talos/`), or deploy an out-of-the-box second brain with a single command via `TalosBrain`.
- **Transparent Co-Building on Real Projects**: Through the unified Haaper Starlink Lab portal (`haaper-starlink-portal`), cross-platform `TalosBrain` verification, MCP host conformance benchmarks, and `TALOS GEB` multi-agent desktop previews open progressively to community contributors.
- **Restrained Long-Term Vision**: An independent Agent OS runtime and `TALOS World` remain long-term explorations rather than feature commitments for current releases.

---

## 6. Version Lineage and Citation

- **v0.3 → v0.4 (May–June 2026)**: Established personal context sovereignty, the eight-layer context model, and the context lifecycle (Write → Retrieve → Compress → Audit → Recycle). Published papers, PDFs, tags, and the v0.4 Zenodo DOI (`10.5281/zenodo.20567444`) remain unchanged.
- **v0.5 (2026-09-06)**: Established the control plane, single source of truth, optimistic revision locks, and controlled cross-app actions (Intent → Approval → Receipt → Reconciliation).
- **v0.6 (2026-12-05)**: Codified multi-host decoupling, the cross-AI proposal loop, the four-tier verification evidence model (L1–L4), and archive-without-broken-links governance.
- **v0.7 (2026-12-21)**: Establishes bidirectional cognitive alignment and the four-layer collaborative stack (Memory & Knowledge, Boundary & Control, Multi-Agent Orchestration, Comprehension Bandwidth & Runtime), incorporating the December 2026 cognitive and multi-agent ecosystem into the unified framework.

This document and its Chinese counterpart constitute the final TALOS Framework v0.7 texts under CC BY-SA 4.0. Version 0.7 does not reuse the v0.4 DOI as its own identifier, claims no new DOI, and does not retroactively alter historical versions or individual software repository licenses. Cite version 0.7, the date 2026-12-21, and the corresponding GitHub release entry.
