<template>
  <article class="doc-card glass-panel fade-up" :style="{ animationDelay: delay }">
    <header class="doc-head">
      <h3>{{ doc.title }}</h3>
      <span :class="['status', `status-${doc.status}`]">{{ doc.status }}</span>
    </header>

    <p class="summary">{{ doc.summary }}</p>

    <div class="tags">
      <span v-for="tag in doc.tags" :key="tag">#{{ tag }}</span>
    </div>

    <section v-if="doc.needsInstall" class="install-brief">
      <small>安装路径: <code>{{ doc.installPath || '未配置' }}</code></small>
      <a
        v-if="doc.downloadUrl"
        :href="doc.downloadUrl"
        target="_blank"
        rel="noopener noreferrer"
      >
        下载
      </a>
      <small v-else>下载地址: 未提供</small>
    </section>

    <footer class="meta">
      <small>{{ doc.author }}</small>
      <small>{{ doc.updated }}</small>
      <button type="button" @click="$emit('open', doc)">查看详情</button>
    </footer>
  </article>
</template>

<script setup>
defineProps({
  doc: {
    type: Object,
    required: true
  },
  delay: {
    type: String,
    default: '0s'
  }
})

defineEmits(['open'])
</script>

<style scoped>
.doc-card {
  border-radius: 16px;
  padding: 1rem;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.doc-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 18px 48px rgba(14, 66, 147, 0.19);
}

.doc-head {
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
  align-items: start;
}

.doc-head h3 {
  margin: 0;
  font-size: 1.08rem;
}

.status {
  border-radius: 999px;
  padding: 0.16rem 0.54rem;
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  background: #eef2f8;
  color: var(--draft);
}

.status-stable {
  color: var(--success);
  background: rgba(0, 160, 135, 0.12);
}

.status-beta {
  color: var(--accent);
  background: rgba(33, 108, 255, 0.12);
}

.status-experimental {
  color: var(--warning);
  background: rgba(245, 158, 11, 0.14);
}

.summary {
  margin: 0.72rem 0;
  color: var(--text-2);
  line-height: 1.55;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.tags {
  display: flex;
  gap: 0.45rem;
  flex-wrap: wrap;
}

.tags span {
  font-size: 0.72rem;
  color: var(--accent);
  background: rgba(33, 108, 255, 0.09);
  border: 1px solid rgba(33, 108, 255, 0.16);
  border-radius: 999px;
  padding: 0.16rem 0.52rem;
}

.install-brief {
  margin-top: 0.7rem;
  padding: 0.56rem 0.62rem;
  border-radius: 10px;
  border: 1px solid rgba(72, 109, 169, 0.2);
  background: rgba(255, 255, 255, 0.55);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.install-brief small {
  color: var(--text-2);
  font-size: 0.75rem;
}

.install-brief code {
  color: var(--accent);
  background: rgba(33, 108, 255, 0.08);
  border-radius: 6px;
  padding: 0.08rem 0.25rem;
}

.install-brief a {
  font-size: 0.75rem;
  color: var(--accent);
  border: 1px solid rgba(33, 108, 255, 0.2);
  border-radius: 8px;
  padding: 0.2rem 0.45rem;
}

.meta {
  margin-top: 0.8rem;
  padding-top: 0.7rem;
  border-top: 1px solid rgba(72, 109, 169, 0.2);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.meta small {
  color: var(--text-2);
  font-size: 0.75rem;
}

.meta button {
  margin-left: auto;
  border: 1px solid rgba(33, 108, 255, 0.24);
  border-radius: 10px;
  background: rgba(237, 245, 255, 0.9);
  color: var(--accent);
  padding: 0.36rem 0.64rem;
  font: inherit;
  cursor: pointer;
  transition: all 0.2s ease;
}

.meta button:hover {
  transform: translateY(-1px);
  background: rgba(223, 236, 255, 0.95);
}
</style>
