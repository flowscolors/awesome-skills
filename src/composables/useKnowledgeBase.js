import { computed } from 'vue'
import { normalizeDoc } from '@/utils/docs'

const modules = import.meta.glob(['../../context/**/README.md', '../../context/**/index.md'], {
  eager: true,
  import: 'default',
  query: '?raw'
})

const allDocs = Object.entries(modules)
  .map(([path, raw]) => normalizeDoc(path, String(raw)))
  .sort((a, b) => b.updated.localeCompare(a.updated))

export function useKnowledgeBase() {
  const docs = computed(() => allDocs)
  return { docs }
}
