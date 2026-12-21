# TALOS 系统与应用

TALOS 围绕人的资料、认知边界、多智能体协作与可核对成果组织工作。各组件按统一协议分层演进，各自独立验证与发布；下图展示全栈职责关系，不代表所有内部模块均已合并进同一公开安装包。

```text
                人的目标、已有资料与最终判断权
                              │
        ┌─────────────────────┴─────────────────────┐
        ▼                                           ▼
[1. 记忆与知识层]                           [4. 理解带宽与运行环境层]
 · TalosBrain（全平台外脑部署包）            · Olili（L1-L4 多模态理解画布，内部）
 · TALOS Plugin（Obsidian 原生工作台）       · ArchPilot（零基础架构总控开源指南）
 · Noos（跨宿主 MCP 记忆内核，内部）         · TALOS Orbit（Mac AI 资产与存储管家）
        │                                    · Antigravity 工作台 / DSH 插件集
        └─────────────────────┬─────────────────────┘
                              ▼
                    [2. 边界与控制层]
             · TALOS System（项目状态机、证据与修订锁）
             · Horos · 知界（人机掌握度双轴与盲区硬门禁，内部）
                              │
                              ▼
                  [3. 多智能体协同调度层]
             · TALOS GEB · 集异璧（多模型盲评挑刺与隔离执行桌面，内测筹备）
                              │
                              ▼
                        [远期探索方向]
             · 独立 Agent OS 运行系统 · TALOS World
```

| 层级与部分 | 负责什么 | 当前公开与验证范围 |
|---|---|---|
| **Framework（本仓库）** | 提供公开理念、架构白皮书（v0.3–v0.7 已发布）与最小模板。 | v0.7 文稿已发布；历史版本按原发布内容保留，文稿不代替具体软件验收。 |
| **TalosBrain** | 个人第二外脑全平台部署包（目录规范、仿生引擎、本地 MCP、跨 AI 适配与 Obsidian 驾驶舱）。 | [公开仓库](https://github.com/Hanhan758/talosbrain) 已发布 `v1.2.0`；前后端统一双核套件的隔离沙盒真人验收持续推进中。 |
| **TALOS Plugin** | 在 Obsidian 桌面端提供全库态势、审批治理、多智能体对话与屈原语音工作台入口。 | [独立公开仓库](https://github.com/WAINAO-Haaper/talos-plugin) 提供 macOS / Windows 安装包（`v0.4.22`）。 |
| **Noos & Horos（内部底座）** | `Noos` 提供纯 MCP 跨宿主个人知识与睡眠代谢；`Horos`（知界）提供人机认知边界路由与盲区终审硬门禁。 | 已在本机多宿主环境通过契约测试与日常运行；当前为私有仓库，尚未面向公众独立分发。 |
| **TALOS System 控制底座** | 组织多项目 `portfolio`、`state-v3`、证据契约与 `talosctl` 受保护写回。 | 私有控制面仓库持续运行，跨 AI 统一入口提议闭环已在本机验证；脱敏架构教学模型已通过 `ArchPilot` 公开。 |
| **TALOS GEB（集异璧）** | 基于 Rust + Tauri v2 的本地多 Agent 双轮圆桌决策与 Git Worktree 隔离执行桌面。 | 私有仓研发与本机实测阶段，已在[星链实验室门户](https://github.com/Hanhan758/haaper-starlink-portal)列入第三核内测筹备。 |
| **Olili（内部插件）** | 桌面 AI 对话侧边栏多模态理解画布（结构图、增量知识图谱、交互沙盒、步进动画）。 | 私有仓维护，已接入本机 Antigravity / Claude / Cursor 工作流。 |
| **TALOS Orbit** | 面向 Apple Silicon Mac 的 SwiftUI + Rust 原生系统监测、AI 缓存识别与可恢复清理工具。 | [公开仓库](https://github.com/Hanhan758/talos-orbit) 已发布 `v2.5.1`（支持 Homebrew 与离线校验）。 |
| **宿主工作台与垂直生态** | [Antigravity 桌面工作台](https://github.com/Hanhan758/talos-antigravity-workbench)、[DSH 公开插件集](https://github.com/Hanhan758/talos-dsh-plugins)（含教学画笔）、[ArchPilot 架构课程](https://github.com/Hanhan758/arch-pilot)与 [GitHub 年报视频 Skill](https://github.com/Hanhan758/github-recap-video)。 | 各公开仓库独立维护与发版，按各自许可证与平台说明使用。 |
| **历史探索与远期愿景** | `TALOS Deck`、`TALOS Haven` 保留本地探索记录；独立 `Agent OS runtime` 与 `TALOS World` 为长期方向。 | 历史归档仓（`talos-dashboard`、`talos-agent-os`、`talos-superbrain-releases`、`talos-sovereign-dual-brain`）仅作演进留档，不再作为当前主入口。 |

用户选择模型、工具和 AI 参与范围。是否使用本地或外部服务、数据发送到哪里，取决于所选服务与实际配置。资料、模型输出和已确认决定需要区分；具体的隐私、许可和权限行为按各组件版本及配置说明。

[当前状态](status.md) · [Agent OS 理念](manifesto.md) · [TALOS World](world.md) · [返回首页](../../README.md)
