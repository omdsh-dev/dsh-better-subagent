<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/omdsh-dev/dsh-better-subagent/main/docs/assets/hero-dark.svg">
    <img src="https://raw.githubusercontent.com/omdsh-dev/dsh-better-subagent/main/docs/assets/hero-light.svg" width="100%" alt="@oh-my-dsh/dsh-better-subagent — 把 Codex / Claude CLI 接成可续接子代理">
  </picture>
</p>

<h1 align="center">@oh-my-dsh/dsh-better-subagent</h1>

<p align="center">
  <strong>把 Codex / Claude CLI 接成可续接的 DSH 子代理，并给全站子任务装上模型分档。</strong><br>
  轻活走 <code>fast</code> 提速省钱，重活走 <code>quality</code> 或直接派给本机 Codex / Claude CLI，原生工具无缝调度。
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@oh-my-dsh/dsh-better-subagent"><img src="https://img.shields.io/npm/v/%40oh-my-dsh%2Fdsh-better-subagent.svg" alt="npm 版本"></a>
  <a href="LICENSE"><img alt="Apache-2.0" src="https://img.shields.io/github/license/omdsh-dev/dsh-better-subagent?color=blue"></a>
  <a href="package.json"><img alt="DSH 0.3.0-rc.1" src="https://img.shields.io/badge/DSH-0.3.0--rc.1-6D4AFF"></a>
  <a href="https://github.com/omdsh-dev/dsh-better-dsh"><img alt="Part of Better DSH" src="https://img.shields.io/badge/part%20of-dsh--better--dsh-246FA3"></a>
</p>

<p align="center">
  <a href="#它能带来什么">核心价值</a> ·
  <a href="#委派与路由如何工作">路由机制</a> ·
  <a href="#快速开始">快速开始</a> ·
  <a href="#常用设置">设置</a> ·
  <a href="#安全与边界">边界</a> ·
  <a href="#开发">开发</a>
</p>

---

## 它能带来什么

- **模型分档（`fast` / `quality`）**：不再把所有子任务都塞进同一个模型——代码检索、文档汇总等轻活自动路由到 `fast` 档，复杂排障与代码审查走 `quality` 档，未配置时默认沿用父会话模型。
- **接入可续接的 Codex / Claude CLI**：把本机已安装的 Codex CLI 或 Claude Code CLI 直接作为 DSH 子代理后端使用；插件自动维护外部会话 ID，主会话可以通过原生 `send_message` 对同一个 CLI 子代理持续追问、补充要求。
- **原生体验零学习成本**：不造第二套子代理体系，完全复用 DSH 原生 `subagent` / `subagent_fork` / `send_message` / `interrupt_agent` / `wait_agent` 工具。
- **PTC 等待不超时**：自动向 [dsh-better-ptc](https://github.com/omdsh-dev/dsh-better-ptc) 注册官方 `wait_agent` 的超时豁免，在 PTC 脚本里并行派发多个子代理并等待汇总，不再耗光 `run_code` 超时预算。
- **运行中子代理退出守卫**：可选开启 `childExitGuard`，当还有直接子代理在跑时拦截主会话提前结束回合，避免“派了任务却忘了收结果”。

## 委派与路由如何工作

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/omdsh-dev/dsh-better-subagent/main/docs/assets/routing-dark.svg">
    <img src="https://raw.githubusercontent.com/omdsh-dev/dsh-better-subagent/main/docs/assets/routing-light.svg" width="100%" alt="@oh-my-dsh/dsh-better-subagent 委派分档与 CLI 路由架构">
  </picture>
</p>

默认安全原则：**两个外部 CLI 后端与退出守卫出厂均为关闭状态**，不会在后台私自启动任何外部进程；你在设置页按需勾选开启并指定权限档后才会生效。

## 快速开始

验收基线为 **DSH `0.3.0-rc.1`**。可单独安装（会自动带入共享依赖 `dsh-better-ptc`），也可随 [Better DSH](https://github.com/omdsh-dev/dsh-better-dsh) 整套安装：

```sh
# 单独安装本插件
dsh plugin --profile <profile> add @oh-my-dsh/dsh-better-subagent

# 或安装 Better DSH 全家桶（已包含本插件）
dsh plugin --profile <profile> add dsh-better-dsh
```

> 安装或升级后请**重启对应 profile**；不要同时显式添加本插件与 `dsh-better-dsh`（保留一个入口即可）。

### 开启 Codex / Claude CLI 子代理（可选）

1. 确保本机已安装并登录 `codex` 或 `claude` CLI；
2. 打开 Plugins 页的 `dsh-better-subagent`（或 Better DSH 的「集成设置 → Subagents」）；
3. 开启对应后端、检查可执行文件路径、选择沙箱/权限档位并保存——**全部配置热更新，无需重启 profile**。

## 常用设置

所有设置项均为**保存即生效**（模型、effort 与 profile 在子代理创建时固定，权限档每轮动态读取）：

| 设置分区 | 主要配置项 | 说明 |
| --- | --- | --- |
| **委派与守卫** | `delegation.prompt`（默认开）、`childExitGuard`（默认关） | 控制是否注入委派纪律提示词，以及是否拦截仍有运行中子代理的回合退出 |
| **模型分档** | `tiers.fast`、`tiers.quality` | 为不同复杂度任务指定 `provider`、`model` 与 `reasoningEffort` |
| **可见范围** | `subagents.eng`（默认开）、`subagents.global`（默认关） | 控制 CLI 后端仅在工程预设可见，还是向所有预设开放 |
| **Codex CLI** | `enabled`、`executable`、`profile`、`permissionMode`、`models` | 权限档支持 `read-only`（默认）/ `workspace-write` / `danger-full-access` |
| **Claude CLI** | `enabled`、`executable`、`permissionMode`、`models` | 权限档支持 `plan`（默认）/ `manual` / `dontAsk` / `acceptEdits` / `auto` / `bypassPermissions` |
| **反向代理信任** | `trustedHosts` | 仅当经反代访问设置接口时配置允许的 host，默认只信任本机 loopback |

## 安全与边界

- **最小权限起步**：Codex 默认 `read-only`，Claude 默认 `plan`，显式调高权限后子代理才会改写文件。
- **不破坏原生注册表**：关闭任意 CLI 后端或退出守卫都不会影响 DSH 原生子代理工具的正常使用。

## 开发

```sh
npm test        # 单元与组件测试
npm run smoke   # 真实宿主运行时冒烟
```

架构、HTTP 诊断接口与测试说明见 [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md)。

## 许可

[Apache License 2.0](LICENSE)。
