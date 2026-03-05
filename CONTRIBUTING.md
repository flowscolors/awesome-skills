# Git 维护约定

## 分支命名

- `feature/xxx`：新增内容或功能
- `fix/xxx`：修复问题
- `chore/xxx`：维护与重构

## Commit 规范

- `docs(agent): ...`
- `docs(skill): ...`
- `docs(plugin): ...`
- `docs(mcp): ...`
- `docs(practice): ...`
- `feat(ui): ...`
- `fix(ui): ...`

## 推荐流程

```bash
git checkout -b feature/add-agent-template
# 编辑 context/<category>/<name>/README.md 或脚本
git add .
git commit -m "docs(agent): add offline planner"
git push -u origin feature/add-agent-template
```
