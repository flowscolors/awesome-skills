---
title: 故障应急 Agent
category: agents
tags: incident,monitoring,offline
status: beta
updated: 2026-02-26
author: sre-lab
summary: 针对插件异常、知识库失效和任务阻塞提供标准化应急处置流程。
installPath: ~/.opencode/agents/incident-responder
---

## 触发条件

- 关键插件不可用
- 内容索引损坏
- 发布任务超时

## 处理步骤

- 冻结发布分支
- 回滚到最近稳定标签
- 启动离线诊断流程并输出报告

## 输出

包括处置时间线、影响评估和后续修复建议。
