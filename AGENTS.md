# AGENTS.md — dsh-better-subagent

DSH 子代理 CLI 适配、等待、child guard、模型分档与设置页插件（`@oh-my-dsh/dsh-better-subagent`）。版本与依赖以 `package.json` 为准。

## 常用命令

- `pnpm typecheck` — TypeScript 检查
- `pnpm build` — 构建 `lib/` 与浏览器 closure（`lib/client.js`）
- `pnpm test` — 构建并运行单测
- `pnpm smoke` — 运行冒烟验证

## 规则

- **路由与身份续接**：本包独占 `/apollo/api/*` 只读兼容路由与 CLI 身份 KV 命名空间，保持同 profile 路径升级可续接；不自动重投已记 delivered 的输入。
- **测试边界**：客户端测试使用 esbuild + `react-test-renderer`，不用 jsdom 替代真实渲染边界。
- **产物与许可**：不提交 `lib/`；保留 `LICENSE` 与 `third-party/` 许可声明。

## 文档目录

- [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) — 子代理路由、CLI 协议与实现细节
- [README.md](README.md) — 安装与配置说明
- 主仓共享规范：`docs/UI-KIT.md`（UI/测试契约）、`docs/RELEASE.md`（多仓发版）
