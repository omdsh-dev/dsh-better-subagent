<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/omdsh-dev/dsh-better-subagent/main/docs/assets/hero-dark.svg">
    <img src="https://raw.githubusercontent.com/omdsh-dev/dsh-better-subagent/main/docs/assets/hero-light.svg" width="100%" alt="@oh-my-dsh/dsh-better-subagent — 把 Codex / Claude CLI 接成可续接子代理">
  </picture>
</p>

<h1 align="center">@oh-my-dsh/dsh-better-subagent</h1>

<p align="center">
  <strong>把 Codex / Claude CLI 接成可续接 DSH 子代理，并支持 <code>fast</code> / <code>quality</code> 模型分档。</strong>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@oh-my-dsh/dsh-better-subagent"><img src="https://img.shields.io/npm/v/%40oh-my-dsh%2Fdsh-better-subagent.svg" alt="npm 版本"></a>
  <a href="LICENSE"><img alt="Apache-2.0" src="https://img.shields.io/github/license/omdsh-dev/dsh-better-subagent?color=blue"></a>
  <a href="package.json"><img alt="DSH 0.3.x" src="https://img.shields.io/badge/DSH-0.3.x-6D4AFF"></a>
  <a href="https://github.com/omdsh-dev/dsh-better-dsh"><img alt="Part of Better DSH" src="https://img.shields.io/badge/part%20of-dsh--better--dsh-246FA3"></a>
</p>

<p align="center">
  <a href="#快速开始">快速开始</a> ·
  <a href="#路由与协同机制">路由机制</a> ·
  <a href="#关键配置">关键配置</a>
</p>

> [!TIP]
> 本插件是 **[Better DSH](https://github.com/omdsh-dev/dsh-better-dsh)**（`dsh-better-dsh`）套装的一部分：支持单独安装，但**更推荐直接安装完整套装**（请勿同时显式添加两者）。

## 快速开始

```sh
# 推荐：安装 Better DSH 全家桶（已包含本插件与工程预设）
dsh plugin --profile <profile> add dsh-better-dsh

# 或仅单独安装本插件（自动带入 dsh-better-ptc）
dsh plugin --profile <profile> add @oh-my-dsh/dsh-better-subagent
```

> 安装或升级后请**重启对应 profile**；适配 **DSH `0.3.x`**。两个 CLI 后端出厂默认关闭，可在设置页按需启用并**热更新生效**。

## 路由与协同机制

复用原生 `subagent` / `send_message` / `wait_agent` 工具，同时向 [dsh-better-ptc](https://github.com/omdsh-dev/dsh-better-ptc) 注册 `wait_agent` 超时豁免。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/omdsh-dev/dsh-better-subagent/main/docs/assets/routing-dark.svg">
    <img src="https://raw.githubusercontent.com/omdsh-dev/dsh-better-subagent/main/docs/assets/routing-light.svg" width="100%" alt="@oh-my-dsh/dsh-better-subagent 委派分档与 CLI 路由架构">
  </picture>
</p>

| 能力 | 作用 | 默认状态 |
| --- | --- | --- |
| **模型分档** | `fast` 轻活提速、`quality` 重活精算，未配置沿用父会话 | 按需配置 |
| **Codex / Claude CLI** | 自动维护外部会话 ID，支持 `send_message` 持续追问 | 默认关闭 |
| **PTC 等待豁免** | `wait_agent` 在 `run_code` 内阻塞等待不消耗脚本超时 | 自动启用 |
| **退出守卫** | 仍有运行中直接子代理时拦截提前结束回合 | 默认关闭 |

## 关键配置

所有配置项在「集成设置 → Subagents」中**保存即生效**：

| 分区 | 主要配置项 | 说明 |
| --- | --- | --- |
| **委派与守卫** | `delegation.prompt` / `childExitGuard` | 委派纪律提示词（默认开）与子代理退出守卫（默认关） |
| **模型分档** | `tiers.fast` / `tiers.quality` | 配置 `provider`、`model` 与 `reasoningEffort` |
| **可见范围** | `subagents.eng` / `subagents.global` | 仅工程预设可见（默认开）或全局开放（默认关） |
| **Codex CLI** | `enabled` / `executable` / `profile` / `permissionMode` | 默认 `read-only`，可选 `workspace-write` / `danger-full-access` |
| **Claude CLI** | `enabled` / `executable` / `permissionMode` | 默认 `plan`，可选 `manual` / `dontAsk` / `acceptEdits` / `auto` / `bypassPermissions` |
| **反代信任** | `trustedHosts` | 仅反代场景配置允许的 host，默认只信任 loopback |

<details>
<summary><strong>开发与测试</strong></summary>

```sh
npm test        # 单元与组件测试
npm run smoke   # 真实宿主运行时冒烟
```

架构、HTTP 诊断接口与安全边界见 [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md)。
</details>

## 许可

[Apache License 2.0](LICENSE)。
