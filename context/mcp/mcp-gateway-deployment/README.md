---
title: MCP Gateway 离线部署指南
category: mcp
tags: mcp,gateway,deployment
status: beta
updated: 2026-03-03
author: infra-team
summary: 说明在内网部署 MCP Gateway 的网络、鉴权与日志策略，保障工具调用可观测可追踪。
installPath: ~/.opencode/mcp/gateway
---

## 部署步骤

- 拉取离线部署包
- 配置工具白名单
- 配置鉴权策略
- 启动并校验健康状态

## 验证项

- 工具调用延迟是否达标
- 权限拒绝是否按预期拦截
- 审计日志是否完整落盘
