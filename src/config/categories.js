export const categoryConfig = {
  agents: {
    key: 'agents',
    label: 'Agents',
    title: 'Agent 资产库',
    intro: '沉淀离线可用的 Agent 角色、职责边界、执行模板与运行准则。'
  },
  skills: {
    key: 'skills',
    label: 'Skills',
    title: 'Skill 能力库',
    intro: '维护可复用技能包，包括触发条件、输入输出规范和落地示例。'
  },
  plugins: {
    key: 'plugins',
    label: 'Plugins',
    title: 'Plugin 插件库',
    intro: '管理插件集成方法、配置策略、兼容约束和离线替代方案。'
  },
  mcp: {
    key: 'mcp',
    label: 'MCP',
    title: 'MCP 协议与服务库',
    intro: '维护 MCP Server 接入、工具映射、权限边界和离线调用实践。'
  },
  'best-practices': {
    key: 'best-practices',
    label: 'Best Practices',
    title: '最佳实践',
    intro: '发布团队规范、发布流程、运维手册和常见问题解法。'
  }
}

export const categoryOrder = ['agents', 'skills', 'plugins', 'mcp', 'best-practices']

export function isValidCategory(key) {
  return Object.hasOwn(categoryConfig, key)
}
