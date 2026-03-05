<template>
  <section class="library-head glass-panel fade-up">
    <h1 class="section-title">{{ currentCategory.title }}</h1>
    <p class="section-subtitle">{{ currentCategory.intro }}</p>
    <p class="head-tip">总数 {{ scopedDocs.length }} · 筛选后 {{ filteredDocs.length }}</p>
  </section>

  <FilterToolbar
    delay="0.03s"
    v-model:search="search"
    v-model:selected-tag="selectedTag"
    v-model:selected-status="selectedStatus"
    :tag-options="tagOptions"
    :status-options="statusOptions"
  />

  <section v-if="filteredDocs.length" class="grid-wrap">
    <DocCard
      v-for="(doc, index) in filteredDocs"
      :key="doc.id"
      :doc="doc"
      :delay="`${index * 0.03}s`"
      @open="openDoc"
    />
  </section>

  <section v-else class="empty glass-panel fade-up">
    <h3>没有匹配结果</h3>
    <p>尝试清空筛选条件，或者新增一篇 Markdown 文档。</p>
  </section>

  <DocModal :doc="selectedDoc" @close="selectedDoc = null" />
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import FilterToolbar from '@/components/FilterToolbar.vue'
import DocCard from '@/components/DocCard.vue'
import DocModal from '@/components/DocModal.vue'
import { useKnowledgeBase } from '@/composables/useKnowledgeBase'
import { categoryConfig, isValidCategory, categoryOrder } from '@/config/categories'

const route = useRoute()
const router = useRouter()
const { docs } = useKnowledgeBase()

const search = ref('')
const selectedTag = ref('all')
const selectedStatus = ref('all')
const selectedDoc = ref(null)

const categoryKey = computed(() => String(route.params.category || categoryOrder[0]))

watch(
  categoryKey,
  (key) => {
    if (!isValidCategory(key)) {
      router.replace('/agents')
      return
    }
    search.value = ''
    selectedTag.value = 'all'
    selectedStatus.value = 'all'
    selectedDoc.value = null
  },
  { immediate: true }
)

const currentCategory = computed(() => categoryConfig[categoryKey.value] || categoryConfig.agents)

const scopedDocs = computed(() => docs.value.filter((doc) => doc.category === categoryKey.value))

const tagOptions = computed(() => {
  const tags = new Set()
  scopedDocs.value.forEach((doc) => doc.tags.forEach((tag) => tags.add(tag)))
  return Array.from(tags).sort((a, b) => a.localeCompare(b))
})

const statusOptions = computed(() => {
  const statuses = new Set(scopedDocs.value.map((doc) => doc.status))
  return Array.from(statuses).sort((a, b) => a.localeCompare(b))
})

const filteredDocs = computed(() => {
  const keyword = search.value.trim().toLowerCase()

  return scopedDocs.value.filter((doc) => {
    const byTag = selectedTag.value === 'all' || doc.tags.includes(selectedTag.value)
    const byStatus = selectedStatus.value === 'all' || doc.status === selectedStatus.value

    const byKeyword =
      !keyword ||
      doc.title.toLowerCase().includes(keyword) ||
      doc.summary.toLowerCase().includes(keyword) ||
      doc.tags.join(' ').toLowerCase().includes(keyword) ||
      doc.downloadUrl.toLowerCase().includes(keyword) ||
      doc.installPath.toLowerCase().includes(keyword) ||
      doc.body.toLowerCase().includes(keyword)

    return byTag && byStatus && byKeyword
  })
})

function openDoc(doc) {
  selectedDoc.value = doc
}
</script>

<style scoped>
.library-head {
  border-radius: 18px;
  padding: 1rem;
  margin-bottom: 0.8rem;
}

.head-tip {
  margin: 0.7rem 0 0;
  color: var(--accent);
  font-size: 0.82rem;
}

.grid-wrap {
  margin-top: 0.78rem;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.72rem;
}

.empty {
  margin-top: 0.75rem;
  border-radius: 16px;
  padding: 1.1rem;
  text-align: center;
}

.empty h3 {
  margin: 0;
}

.empty p {
  margin: 0.5rem 0 0;
  color: var(--text-2);
}

@media (max-width: 1080px) {
  .grid-wrap {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 700px) {
  .grid-wrap {
    grid-template-columns: 1fr;
  }
}
</style>
