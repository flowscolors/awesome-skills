---
title: Git 同步审计插件
category: plugins
tags: git,audit,compliance
status: stable
updated: 2026-02-24
author: security-team
summary: 追踪内容仓库的变更来源和审批链，满足内网合规要求。
installPath: ~/.opencode/plugins/git-sync-audit
---

## 核心能力

- 提取提交人、分支、提交说明
- 记录审批人与审核结论
- 导出审计日志

## 输出字段

- commit-id
- author
- reviewer
- merged-at
