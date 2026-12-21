<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/brand/lockup-horizontal-reverse.svg">
    <source media="(prefers-color-scheme: light)" srcset="assets/brand/lockup-horizontal.svg">
    <img alt="TALOS" src="assets/brand/lockup-horizontal.svg" width="347">
  </picture>
</p>

# TALOS

**从自己的资料出发，与智能体持续协作。**

> [!NOTE]
> **统一对外门户**：外脑玩家 / Haaper 星链实验室统一对外门户现已收敛至 **[Haaper Starlink Portal](https://hanhan758.github.io/haaper-starlink-portal/)**（源码仓库：[`haaper-starlink-portal`](https://github.com/Hanhan758/haaper-starlink-portal)）。本仓库聚焦 **TALOS 公开框架规范、Agent OS 核心宣言（已完整合入 [`docs/agent-os/`](docs/agent-os/manifesto.md)）、基础模板与白皮书文稿**。

TALOS 探索如何组织资料、目标与经验，让人和智能体在清楚的边界内协作，留下可核对、可接续的成果。用户选择自己的资料、模型和工具，并决定 AI 参与的范围。

这个仓库汇集 TALOS 的公开框架、理念与系统介绍、基础模板和官网源码。Framework v0.7 文稿已发布，将早期「个人上下文说明书」正式演进为**本地优先的个人认知与智能体协作系统**与四层协同栈；跨平台外脑部署包 `TalosBrain`、独立工具与内部运行模块按各自成熟度分阶段推进与验证。独立 Agent OS 运行系统和 TALOS World 是后续规划，各部分的成熟度不同。

## 从这里开始

| 想了解什么 | 入口 |
|---|---|
| TALOS 的理念与协作方式 | [Agent OS 理念](docs/agent-os/manifesto.md) |
| 系统由哪些部分组成 | [系统与应用关系](docs/agent-os/system-map.md) |
| 目前已经做到什么、哪些还待验证 | [当前状态](docs/agent-os/status.md) |
| 未来的世界愿景 | [TALOS World](docs/agent-os/world.md) |
| 名称与文化来源 | [TALOS 的名称](docs/agent-os/origins.md) |
| 如何组织自己的资料 | [基础模板](template/minimal-talos/README.md) |
| 给已有 Obsidian 库加工作台插件 | [TALOS for Obsidian](https://github.com/WAINAO-Haaper/talos-plugin)（macOS / Windows） |
| 访问统一对外门户与产品矩阵 | [外脑玩家 · 星链实验室门户](https://hanhan758.github.io/haaper-starlink-portal/)（[`haaper-starlink-portal`](https://github.com/Hanhan758/haaper-starlink-portal)） |
| 一行命令部署个人第二外脑全量包 | [TalosBrain](https://github.com/Hanhan758/talosbrain)（macOS / Windows / Linux 全量正式版；原 `talos-superbrain-releases` 已归档） |
| Apple Silicon Mac AI 资产与存储管家 | [TALOS Orbit](https://github.com/Hanhan758/talos-orbit)（SwiftUI + Rust 原生单二进制引擎） |
| 零基础架构思维与工程总控开源课程 | [ArchPilot](https://github.com/Hanhan758/arch-pilot)（6 周路线 + `TALOS-Lite` 脱敏模型） |
| 公开论文和历史版本 | [论文与版本](#论文与版本) |
| 官网源码和本地预览 | [官网说明](website/README.md) |

## 当前主线与四层协同栈

围绕「既帮智能体接住个人历史上下文，又帮使用者守住认知边界与理解带宽」，当前生态按四层协同栈推进：

- **记忆与知识层**：面向个人开箱即用的跨平台部署包已演进为 [TalosBrain](https://github.com/Hanhan758/talosbrain)（原 `candidate.22` 测试包分发仓已归档），配合 [TALOS Plugin](https://github.com/WAINAO-Haaper/talos-plugin) Obsidian 工作台与内部跨宿主 MCP 记忆底座 `Noos`。
- **边界与控制层**：由 `TALOS System` 项目控制底座（跨 AI 统一入口提议闭环已在本机验证）与 `Horos`（知界 · 人机认知边界与盲区硬门禁）组成。
- **多智能体协同调度层**：由筹备内测中的 `TALOS GEB`（集异璧 · 多模型双轮圆桌决策与隔离执行桌面）承接。
- **理解带宽与运行环境层**：包含内部多模态理解舞台 `Olili`、公开架构总控课程 [ArchPilot](https://github.com/Hanhan758/arch-pilot)、Mac 原生 AI 资产与系统管家 [TALOS Orbit](https://github.com/Hanhan758/talos-orbit)、[Antigravity 桌面工作台](https://github.com/Hanhan758/talos-antigravity-workbench)及 [DSH 公开插件集](https://github.com/Hanhan758/talos-dsh-plugins)，并由 [Haaper 星链实验室](https://hanhan758.github.io/haaper-starlink-portal/) 组织社区实测共建。

各部分的公开范围、验证证据（L1–L4）与当前限制分别说明，仓库中的架构文稿或示意图不代表所有内部模块均已合并进同一公开安装包。详细状态见[系统与应用关系](docs/agent-os/system-map.md)与[当前状态](docs/agent-os/status.md)。

本仓库现有官网源码和历史快照包含不同时期的阶段说明；其中标注 2026 年 9 月的状态是当时的记录，当前进展以 [v0.7 框架文稿](whitepaper/TALOS_Manifesto_v0.7.md)、本仓库[状态页](docs/agent-os/status.md)及各组件实际发布说明为准。

## 统一基础与母版

TALOS 以资料、任务和协作规则为共同基础；资料库框架包以既有实践为参考逐步建设。各部分的可用范围、验证证据与当前状态分别说明，见[系统与应用关系](docs/agent-os/system-map.md)。

## 论文与版本

- [Framework v0.7 中文正式版](whitepaper/TALOS_Manifesto_v0.7.md) · [English v0.7](whitepaper/TALOS_Manifesto_v0.7_EN.md) · [版本说明](RELEASE_NOTES_v0.7.md)
- [v0.7 中文 PDF](whitepaper/TALOS_Manifesto_v0.7.pdf) · [English PDF](whitepaper/TALOS_Manifesto_v0.7_EN.pdf)
- [Framework v0.6 中文正式版](whitepaper/TALOS_Manifesto_v0.6.md) · [English v0.6](whitepaper/TALOS_Manifesto_v0.6_EN.md) · [v0.6 架构图](assets/readme/talos-v0.6-architecture.png)
- [Framework v0.5 中文正式版](whitepaper/TALOS_Manifesto_v0.5.md) · [English v0.5](whitepaper/TALOS_Manifesto_v0.5_EN.md) · [版本说明](RELEASE_NOTES_v0.5.md)
- [v0.5 中文 PDF](whitepaper/TALOS_Manifesto_v0.5.pdf) · [English PDF](whitepaper/TALOS_Manifesto_v0.5_EN.pdf)
- [v0.4 已发表论文](whitepaper/TALOS_Manifesto_v0.4.md) · [PDF](whitepaper/TALOS_Manifesto_v0.4.pdf) · [既有 DOI](https://doi.org/10.5281/zenodo.20567444)
- [v0.3 英文论文](whitepaper/TALOS_Manifesto_v0.3_EN.md) · [GitHub Releases](https://github.com/Hanhan758/talos-framework/releases)

已发表论文保留原文与版本；既有 DOI 对应 v0.4 原发表记录，不作为 v0.5、v0.6 或 v0.7 的新 DOI。论文及历史模板中的术语按其发表时间理解。

## 系统与仓库的关系

[2026-09-10 Agent OS 公开版本快照](history/agent-os-2026-09-10/README.md)保留原文、图解、来源和校验清单。它是历史记录，其中的阶段描述不代表现在的产品状态。旧仓库的原始提交和文件仍可从 [talos-agent-os](https://github.com/Hanhan758/talos-agent-os) 查阅。

[TALOS Dashboard](https://github.com/Hanhan758/talos-dashboard)、[talos-superbrain-releases](https://github.com/Hanhan758/talos-superbrain-releases) 与 [talos-sovereign-dual-brain](https://github.com/Hanhan758/talos-sovereign-dual-brain) 均已完成历史使命并归档；当前跨平台个人外脑部署包见 [TalosBrain](https://github.com/Hanhan758/talosbrain)，Obsidian 插件源码及安装包见独立的 [TALOS Plugin 仓库](https://github.com/WAINAO-Haaper/talos-plugin)。

## 怎样评估进展

设计、代码、本机测试、真实使用和用户验收是不同的证据。每项能力按对应版本的验证范围说明，不以文稿、原型或演示代替实际结果；见[当前状态](docs/agent-os/status.md)。

## 开放内容、产品与服务

公开框架、Agent OS 内容与其他组件的使用边界分别见下方权利说明。历史产品和服务设想保留在[2026 年 9 月首页版本](https://github.com/Hanhan758/talos-framework/blob/17ec9b7c02d552dbf086a3fbdde31538eff21255/README.md)，不视为当前的价格或发售承诺。

## 参与讨论

欢迎在 [Framework Issues](https://github.com/Hanhan758/talos-framework/issues) 讨论公开内容；请使用可分享的示例，不提交私人资料、密钥或未经授权的客户数据。

## License

本仓库包含不同来源和权利范围的内容：

- Framework 原有材料继续按 [CC BY-SA 4.0](LICENSE) 授权；既有论文、模板及第三方内容仍按各自声明使用。
- Agent OS 历史快照中的原创文字与图解保留原有权利，未因迁入本仓库而改为开放许可；请阅读其 [NOTICE](history/agent-os-2026-09-10/NOTICE.md) 和 [PROVENANCE](history/agent-os-2026-09-10/PROVENANCE.md)。
- 本仓库新整理的 Agent OS 文档沿用其原有权利声明，详见[本目录权利说明](docs/agent-os/NOTICE.md)；[品牌标志与资产](assets/brand/README.md)、第三方素材和官网依各自的来源与许可处理。官网第三方材料详见 [THIRD_PARTY_NOTICES](website/THIRD_PARTY_NOTICES.md)。

仓库公开可阅读不等于所有内容具有相同的再利用许可。各部分的原有授权、适用的法定例外及 GitHub 平台权利继续适用。

## English

TALOS explores a local-first personal cognitive and agent collaboration system—aligning personal knowledge, cognitive boundaries, multi-agent orchestration, and comprehension bandwidth for ongoing work with AI. Framework v0.7 is published; public packages (`TalosBrain`, `TALOS Plugin`, `TALOS Orbit`, `ArchPilot`, etc.) and internal runtime modules advance on independent validation tracks. The independent Agent OS runtime and TALOS World remain future directions. See the [current status](docs/agent-os/status.md) and [system map](docs/agent-os/system-map.md) for the scope and limits of each part.

Framework materials retain their existing [CC BY-SA 4.0 license](LICENSE). The [Agent OS historical snapshot](history/agent-os-2026-09-10/NOTICE.md) retains its original rights notice; third-party materials remain subject to their own terms.

作者：外脑玩家 · 维护：[Hanhan758](https://github.com/Hanhan758)
