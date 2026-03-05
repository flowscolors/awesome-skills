---
title: 上线前 QA Checklist Skill
category: skills
tags: qa,release,checklist
status: stable
updated: 2026-03-01
author: qa-bot
summary: 在发布前对 Markdown 结构、链接完整性和元信息进行自动核查。
installPath: ~/.opencode/skills/qa-checklist
---

## 输入

- 待发布分支
- 内容目录范围

## 执行项

- 校验 Front Matter 字段是否齐全
- 检查 `updated` 时间与提交记录是否一致
- 检查链接是否指向离线可访问地址

## 结果

输出通过/失败项清单，并附修复建议。
