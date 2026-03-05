<template>
  <section class="hero glass-panel fade-up">
    <p class="badge">Offline First Knowledge Operating System</p>
    <h1>用 Git 维护 OpenCode 知识资产，用 Vue 可视化发布</h1>
    <p>
      该站点聚合离线环境下的 Agent / Skill / Plugin / MCP / Best Practice，支持分类筛选、全文查找和可视化阅读。
    </p>
    <div class="hero-actions">
      <RouterLink to="/agents">进入知识库</RouterLink>
      <RouterLink to="/best-practices" class="ghost">查看最佳实践</RouterLink>
    </div>
  </section>

  <section class="module-intro">
    <header class="latest-head">
      <h2 class="section-title">核心模块介绍</h2>
      <p class="section-subtitle">快速了解 Agent、Skill、Plugins、MCP 在 OpenCode 中的角色</p>
    </header>

    <div class="intro-grid">
      <article
        v-for="(item, index) in introItems"
        :key="item.name"
        class="intro-card glass-panel fade-up"
        :style="{ animationDelay: `${index * 0.04}s` }"
      >
        <p class="intro-kicker">{{ item.name }}</p>
        <h3>{{ item.title }}</h3>
        <p>{{ item.desc }}</p>
        <RouterLink v-if="item.link" :to="item.link">查看内容</RouterLink>
        <span v-else>内容建设中</span>
      </article>
    </div>
  </section>

  <section class="stats-grid">
    <RouterLink
      v-for="(item, index) in categoryCards"
      :key="item.key"
      class="stat-card glass-panel fade-up"
      :style="{ animationDelay: `${index * 0.05}s` }"
      :to="`/${item.key}`"
    >
      <div>
        <small>{{ item.label }}</small>
        <h3>{{ item.count }}</h3>
      </div>
      <p>{{ item.intro }}</p>
    </RouterLink>
  </section>

  <section class="latest">
    <header class="latest-head">
      <h2 class="section-title">最新更新</h2>
      <p class="section-subtitle">快速追踪最近维护的文档</p>
    </header>

    <div class="latest-list">
      <article
        v-for="(doc, index) in latestDocs"
        :key="doc.id"
        class="latest-item glass-panel fade-up"
        :style="{ animationDelay: `${index * 0.06}s` }"
      >
        <p class="latest-meta">{{ doc.updated }} · {{ categoryConfig[doc.category]?.label || doc.category }}</p>
        <h3>{{ doc.title }}</h3>
        <p>{{ doc.summary }}</p>
        <RouterLink :to="`/${doc.category}`">打开分类页</RouterLink>
      </article>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useKnowledgeBase } from '@/composables/useKnowledgeBase'
import { categoryConfig } from '@/config/categories'

const { docs } = useKnowledgeBase()

const introItems = [
  {
    name: 'Agent',
    title: '任务执行角色',
    desc: '负责需求理解、任务分解和编排执行，是自动化链路的核心入口。',
    link: '/agents'
  },
  {
    name: 'Skill',
    title: '可复用能力模块',
    desc: '沉淀标准化能力单元，定义输入输出与约束，供 Agent 按需调用。',
    link: '/skills'
  },
  {
    name: 'Plugins',
    title: '外部能力扩展层',
    desc: '连接索引、审计、检索等系统，扩展 OpenCode 的上下文和执行能力。',
    link: '/plugins'
  },
  {
    name: 'MCP',
    title: '工具调用协议层',
    desc: '通过标准协议将模型与工具、安全边界、数据源连接起来，提升协作效率。',
    link: '/mcp'
  }
]

const homeCategoryOrder = ['agents', 'skills', 'plugins', 'mcp']

const categoryCards = computed(() =>
  homeCategoryOrder.map((key) => ({
    key,
    label: categoryConfig[key].label,
    intro: categoryConfig[key].intro,
    count: docs.value.filter((item) => item.category === key).length
  }))
)

const latestDocs = computed(() => docs.value.slice(0, 6))
</script>

<style scoped>
.hero {
  border-radius: 22px;
  padding: clamp(1rem, 2.7vw, 2rem);
}

.badge {
  width: fit-content;
  margin: 0;
  border-radius: 999px;
  background: rgba(33, 108, 255, 0.1);
  border: 1px solid rgba(33, 108, 255, 0.21);
  color: var(--accent);
  padding: 0.2rem 0.6rem;
  font-size: 0.75rem;
  letter-spacing: 0.04em;
}

.hero h1 {
  margin: 0.8rem 0;
  font-size: clamp(1.6rem, 3vw, 2.6rem);
  line-height: 1.2;
}

.hero p {
  color: var(--text-2);
  line-height: 1.75;
  margin: 0;
}

.hero-actions {
  margin-top: 1.1rem;
  display: flex;
  gap: 0.7rem;
  flex-wrap: wrap;
}

.hero-actions a {
  padding: 0.56rem 0.9rem;
  border-radius: 11px;
  color: white;
  background: linear-gradient(145deg, #1f6fff, #2f95ff);
  box-shadow: 0 11px 28px rgba(22, 86, 183, 0.28);
}

.hero-actions a.ghost {
  color: var(--accent);
  background: rgba(232, 241, 255, 0.85);
  box-shadow: none;
  border: 1px solid rgba(33, 108, 255, 0.24);
}

.module-intro {
  margin-top: 1.15rem;
}

.intro-grid {
  margin-top: 0.72rem;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.75rem;
}

.intro-card {
  border-radius: 16px;
  padding: 0.9rem;
  min-height: 176px;
  display: flex;
  flex-direction: column;
}

.intro-kicker {
  margin: 0;
  width: fit-content;
  color: var(--accent);
  font-size: 0.74rem;
  border: 1px solid rgba(33, 108, 255, 0.2);
  background: rgba(33, 108, 255, 0.08);
  border-radius: 999px;
  padding: 0.16rem 0.5rem;
}

.intro-card h3 {
  margin: 0.6rem 0 0.45rem;
  font-size: 1rem;
}

.intro-card p {
  margin: 0;
  color: var(--text-2);
  font-size: 0.87rem;
  line-height: 1.6;
}

.intro-card a,
.intro-card span {
  margin-top: auto;
  padding-top: 0.85rem;
  color: var(--accent);
  font-size: 0.82rem;
}

.stats-grid {
  margin-top: 0.95rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 0.75rem;
}

.stat-card {
  border-radius: 16px;
  padding: 0.9rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  min-height: 130px;
}

.stat-card small {
  color: var(--text-2);
}

.stat-card h3 {
  margin: 0.2rem 0 0;
  font-size: 1.5rem;
}

.stat-card p {
  margin: 0;
  color: var(--text-2);
  font-size: 0.88rem;
  line-height: 1.55;
}

.latest {
  margin-top: 1.3rem;
}

.latest-head {
  margin-bottom: 0.7rem;
}

.latest-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
}

.latest-item {
  border-radius: 16px;
  padding: 0.95rem;
}

.latest-meta {
  margin: 0;
  color: var(--text-2);
  font-size: 0.78rem;
}

.latest-item h3 {
  margin: 0.5rem 0;
  font-size: 1.04rem;
}

.latest-item p {
  color: var(--text-2);
  margin: 0;
  line-height: 1.6;
}

.latest-item a {
  display: inline-block;
  margin-top: 0.7rem;
  color: var(--accent);
  font-size: 0.85rem;
}

@media (max-width: 1100px) {
  .intro-grid,
  .stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 900px) {
  .latest-list {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 600px) {
  .intro-grid,
  .stats-grid {
    grid-template-columns: 1fr;
  }
}
</style>
