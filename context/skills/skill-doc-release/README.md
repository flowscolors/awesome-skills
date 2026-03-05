---
title: 文档发布流水线 Skill
category: skills
tags: ci,docs,pipeline
status: experimental
updated: 2026-02-22
author: devops-team
summary: 将文档变更自动打包并生成离线发布产物，适用于内网镜像同步。
installPath: ~/.opencode/skills/doc-release
---

## 执行框架

- 拉取指定标签
- 执行静态站构建
- 产出压缩包与校验文件

## 推荐输出

```bash
build/
  site.tar.gz
  checksums.txt
```

## 注意事项

确保构建过程不依赖公网资源。
