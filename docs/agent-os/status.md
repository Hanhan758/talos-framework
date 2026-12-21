# TALOS 当前状态

核对日期：2026-12-21。这里概述四层协同栈各部分的当前阶段；发布版本、单项自动测试（L2）、本机宿主自用（L3）和真实外部用户验收（L4）分别描述，不能互相替代。具体交付以对应组件的版本说明为准。

| 部分 | 当前情况 | 尚待完成 |
|---|---|---|
| **公开 Framework** | v0.7 中英框架文稿与 PDF 已发布，保留 v0.3–v0.6 历史论文、架构图与基础模板。 | 文稿定稿定义方法与分层协议，不代表所有组件已完成统一打包或商业正式发售。 |
| **TalosBrain 个人外脑包** | 原超级大脑测试仓已归档并演进为跨平台 [TalosBrain v1.2.0](https://github.com/Hanhan758/talosbrain)，支持 macOS / Windows / Linux 一行部署与无损升级，并合入端云主权双脑参考架构。 | 前后端统一双核套件（16 插件界面 + 洁净 Python 仿生引擎 + 库外协调账本）的隔离沙盒真人验收（UAT-01~08）与更广泛外部用户打卡仍在进行。 |
| **TALOS Plugin** | [独立公开仓库](https://github.com/WAINAO-Haaper/talos-plugin)已发布 `v0.4.22` macOS / Windows 安装包。 | 与新一代统一双核套件的深层协同及外部多环境兼容复测持续推进中。 |
| **Noos & Horos（内部认知底座）** | `Noos`（跨宿主 MCP 记忆与代谢底座）与 `Horos`（知界 · 人机认知边界与盲区硬门禁）已通过本机契约与并发测试并投入日常运行。 | 当前为私有仓库，跨设备泛化引导与公开开源/分发边界尚待评估。 |
| **TALOS System 控制底座** | 多项目 `portfolio`、`state-v3`、`talosctl` 控制面与跨 AI 统一入口提议闭环已在本机工作区验证并持续运行；脱敏教学模型 `TALOS-Lite` 已随 `ArchPilot` 公开。 | 面向外部团队的通用独立分发包尚未开放。 |
| **TALOS GEB（集异璧）** | Rust + Tauri v2 多 Agent 圆桌决策与隔离执行桌面已完成本机核心守护进程与多 CLI 接入。 | 当前为私有仓研发状态，已在[星链实验室门户](https://github.com/Hanhan758/haaper-starlink-portal)列入第三核筹备，尚未开放公测安装包。 |
| **Olili（内部理解带宽插件）** | L1–L4 多模态可视化侧边栏与 `transcript` 旁路解析已在本机桌面宿主投入使用并通过测试套件。 | 当前为私有仓，跨宿主独立安装体验与公开发布排期待定。 |
| **TALOS Orbit** | Apple Silicon 原生系统监测与 AI 资产安全清理工具已公开发布 [v2.5.1](https://github.com/Hanhan758/talos-orbit/releases/latest)。 | 仅支持 macOS 14+（arm64），不包含 Intel Mac 或 Windows / Linux 支持。 |
| **宿主工作台、课程与生态组件** | [Antigravity 桌面工作台](https://github.com/Hanhan758/talos-antigravity-workbench)、[ArchPilot v1.0](https://github.com/Hanhan758/arch-pilot)、[TALOS DSH Plugins](https://github.com/Hanhan758/talos-dsh-plugins) 与 [GitHub Recap Video Skill](https://github.com/Hanhan758/github-recap-video) 均已公开可用。 | 各仓库按自身适用宿主版本与许可证独立演进；星链实验室第二核（MCP 跨宿主兼容基准）仍在筹备中。 |
| **历史探索与远期愿景** | `TALOS Deck`、`TALOS Haven` 保留本机探索候选；独立 `Agent OS runtime` 与 `TALOS World` 作为长期方向保留。 | 愿景与原型不构成当前正式产品交付承诺。 |

完整商业产品的正式发售仍需真实外部新用户独立验收（L4），以及适用的权利、商业和法律核准。文档更新与单个组件的发版，不会自动改变其他部分的验证状态。

系统职责与分层关系见[系统与应用](system-map.md)。[2026-09-10 Agent OS 快照](../../history/agent-os-2026-09-10/README.md)保留当时的历史表达，不作为当前状态依据。

[返回首页](../../README.md)
