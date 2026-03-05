# OpenCode Offline Hub

一个面向离线环境的 OpenCode 知识展示与维护站点，覆盖：

- Agents
- Skills
- Plugins
- MCP
- Best Practices

前端基于 Vue 3 + Vite，内容基于 Git 维护 Markdown 文件，适合在内网或离线环境持续演进。
下载包会根据本地 `context` 目录自动打包生成，不依赖外部下载链接。

## 快速开始

```bash
npm install
npm run dev
```

## 离线环境依赖安装

如果当前环境不能访问公网 npm（如 `EAI_AGAIN`），请切换到内网 npm 镜像或本地离线仓库：

```bash
npm config set registry http://<your-internal-npm-registry>
npm install
```

如果你们已有离线缓存包，也可以使用预热的 `node_modules` 或离线制品仓库进行安装。

生产构建：

```bash
npm run build
npm run preview
```

## 内容维护方式（Git + Markdown）

所有内容都在 `context/` 目录，按分类管理：

```text
context/
  agents/
    <agent-name>/
      README.md
      install.sh (optional)
  skills/
    <skill-name>/
      README.md
      install.sh (optional)
  plugins/
    <plugin-name>/
      README.md
      install.sh (optional)
  mcp/
    <mcp-name>/
      README.md
      install.sh (optional)
  best-practices/
    <practice-name>/
      README.md
```

每篇文档建议使用 Front Matter：

```md
---
title: 文档标题
category: agents
tags: offline,workflow,status
status: stable
updated: 2026-03-01
author: your-name
summary: 50-120 字摘要
installPath: ~/.opencode/<category>/<name>
---

正文内容...
```

安装字段说明：

- `download`：无需手填。系统会基于 `context/<category>/<name>/` 本地目录自动打包成 zip 并提供下载
- `installPath`：在 OpenCode 机器上的安装目录
- 默认目录建议：
- `agents` -> `~/.opencode/agents`
- `skills` -> `~/.opencode/skills`
- `plugins` -> `~/.opencode/plugins`
- `mcp` -> `~/.opencode/mcp`

## 推荐 Git 流程

```bash
git checkout -b docs/add-new-agent
# 编辑 context/**/<name>/README.md 或脚本
git add context
git commit -m "docs(agent): add xxx"
git push
```

## 已实现能力

- 分类页面（Agents / Skills / Plugins / MCP / Best Practices）
- 每个页面支持关键字搜索
- 每个页面支持标签与状态筛选
- 可安装分类（Agent / Skill / Plugin / MCP）按本地目录自动生成 zip 下载
- 毛玻璃卡片、浅色科技风、蓝色强调色、动画层次
- 点击卡片查看全文（Markdown 渲染）
