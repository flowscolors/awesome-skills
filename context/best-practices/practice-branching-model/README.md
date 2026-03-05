---
title: 知识库分支管理最佳实践
category: best-practices
tags: git,workflow,governance
status: stable
updated: 2026-03-04
author: platform-team
summary: 推荐使用 trunk + 短分支模型维护文档资产，提升交付速度并降低冲突。
---

## 建议分支策略

- `main`：仅保留可发布内容
- `feature/*`：短期编辑分支
- `release/*`：阶段性冻结和验收

## Commit 规范

- `docs(agent): ...`
- `docs(skill): ...`
- `docs(plugin): ...`
- `docs(mcp): ...`
- `docs(practice): ...`
