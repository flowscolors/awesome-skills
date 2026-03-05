---
title: 离线部署检查清单
category: best-practices
tags: deployment,offline,checklist
status: stable
updated: 2026-02-28
author: infra-team
summary: 发布离线知识站点前的标准检查项，避免运行期资源缺失和访问异常。
---

## 部署前检查

- Node 版本与依赖缓存是否就绪
- 构建产物是否包含全部静态资源
- 路由刷新是否配置回退
- 浏览器离线缓存是否符合预期

## 发布后验证

- 首页加载时间
- 分类筛选可用性
- Markdown 弹窗渲染正确性
