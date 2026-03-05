---
title: 本地 RAG 索引插件
category: plugins
tags: rag,index,search
status: beta
updated: 2026-03-03
author: ai-platform
summary: 用于离线知识检索，将 Markdown 内容向量化并建立本地检索索引。
installPath: ~/.opencode/plugins/local-rag
---

## 功能

- 扫描 `context/` 目录
- 分块索引并更新向量数据库
- 提供语义检索接口

## 配置建议

- 设置增量索引间隔
- 为高频分类建立专属索引池
