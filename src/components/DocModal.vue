<template>
  <Transition name="modal">
    <div v-if="doc" class="modal-wrap" @click.self="$emit('close')">
      <article class="modal-card glass-panel">
        <header class="modal-header">
          <div>
            <h3>{{ doc.title }}</h3>
            <p>{{ doc.author }} · {{ doc.updated }}</p>
          </div>
          <button type="button" @click="$emit('close')">关闭</button>
        </header>

        <div class="modal-tags">
          <span v-for="tag in doc.tags" :key="tag">#{{ tag }}</span>
        </div>

        <section v-if="doc.needsInstall" class="install-panel">
          <p><strong>安装路径:</strong> <code>{{ doc.installPath || '未配置' }}</code></p>
          <p v-if="doc.downloadUrl">
            <strong>下载地址:</strong>
            <a :href="doc.downloadUrl" target="_blank" rel="noopener noreferrer">{{ doc.downloadUrl }}</a>
          </p>
          <p v-else><strong>下载地址:</strong> 未提供</p>
        </section>

        <section class="markdown-body" v-html="html"></section>
      </article>
    </div>
  </Transition>
</template>

<script setup>
import { computed } from 'vue'
import { markdownToHtml } from '@/utils/docs'

const props = defineProps({
  doc: {
    type: Object,
    default: null
  }
})

defineEmits(['close'])

const html = computed(() => (props.doc ? markdownToHtml(props.doc.body) : ''))
</script>

<style scoped>
.modal-wrap {
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(18, 33, 61, 0.34);
  backdrop-filter: blur(3px);
  display: grid;
  place-items: center;
  padding: 1rem;
}

.modal-card {
  width: min(900px, 100%);
  max-height: 88vh;
  overflow: auto;
  border-radius: 18px;
  padding: 1rem;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  align-items: start;
}

.modal-header h3 {
  margin: 0;
}

.modal-header p {
  margin: 0.36rem 0 0;
  color: var(--text-2);
  font-size: 0.86rem;
}

.modal-header button {
  border: 0;
  border-radius: 10px;
  padding: 0.5rem 0.72rem;
  background: rgba(231, 241, 255, 0.9);
  color: var(--accent);
  cursor: pointer;
}

.modal-tags {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin: 0.8rem 0;
}

.modal-tags span {
  font-size: 0.74rem;
  color: var(--accent);
  background: rgba(33, 108, 255, 0.09);
  border: 1px solid rgba(33, 108, 255, 0.16);
  border-radius: 999px;
  padding: 0.2rem 0.55rem;
}

.install-panel {
  margin: 0.1rem 0 0.9rem;
  border: 1px solid rgba(72, 109, 169, 0.2);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.55);
  padding: 0.72rem;
}

.install-panel p {
  margin: 0.22rem 0;
  color: var(--text-2);
  line-height: 1.6;
}

.install-panel code {
  color: var(--accent);
  background: rgba(33, 108, 255, 0.08);
  border-radius: 6px;
  padding: 0.08rem 0.25rem;
}

.install-panel a {
  color: var(--accent);
  word-break: break-all;
}

.markdown-body {
  color: var(--text-1);
  line-height: 1.75;
  font-size: 0.95rem;
}

.markdown-body :deep(h1),
.markdown-body :deep(h2),
.markdown-body :deep(h3) {
  margin: 1.2rem 0 0.5rem;
}

.markdown-body :deep(p) {
  margin: 0.5rem 0;
}

.markdown-body :deep(ul) {
  padding-left: 1.15rem;
  margin: 0.55rem 0;
}

.markdown-body :deep(code) {
  background: rgba(22, 82, 171, 0.09);
  padding: 0.1rem 0.28rem;
  border-radius: 6px;
}

.markdown-body :deep(.md-code) {
  position: relative;
  background: #f0f5fd;
  border: 1px solid rgba(80, 114, 166, 0.2);
  border-radius: 12px;
  padding: 0.7rem;
  overflow-x: auto;
}

.markdown-body :deep(.md-code code) {
  background: transparent;
  padding: 0;
}

.markdown-body :deep(.md-lang) {
  position: absolute;
  right: 0.7rem;
  top: 0.45rem;
  font-size: 0.72rem;
  color: #5e79a8;
}

.modal-enter-active,
.modal-leave-active {
  transition: all 0.24s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .modal-card,
.modal-leave-to .modal-card {
  transform: translateY(10px) scale(0.98);
}
</style>
