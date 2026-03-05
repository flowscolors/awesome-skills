---
title: 离线任务编排 Agent
category: agents
tags: offline,orchestration,workflow
status: stable
updated: 2026-03-02
author: opencode-team
summary: 负责在离线环境统筹任务拆分、技能分配和执行追踪，是多 Agent 协作入口。
installPath: ~/.opencode/agents/offline-orchestrator
---

## 定位

该 Agent 作为统一入口，接收需求后分解为可执行任务，并路由给不同技能链路。

## 关键职责

- 读取任务优先级与依赖
- 调用 Skill 库进行能力匹配
- 记录执行日志并回写结果

## 最小输入

- 任务目标
- 时间窗口
- 可用资源与权限边界
