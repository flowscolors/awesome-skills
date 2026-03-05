---
title: MCP Server Registry 规范
category: mcp
tags: mcp,registry,governance
status: stable
updated: 2026-03-04
author: platform-architecture
summary: 定义离线环境中的 MCP Server 注册规范，包括命名、版本、能力声明与兼容约束。
installPath: ~/.opencode/mcp/registry
---

## 目标

统一 MCP Server 的元信息标准，避免工具调用时出现能力歧义。

## 核心字段

- server-id
- version
- tools
- auth-scope
- timeout-policy

## 维护建议

- 每次发布新增语义化版本号
- 变更后同步更新能力清单
