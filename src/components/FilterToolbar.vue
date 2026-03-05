<template>
  <section class="toolbar glass-panel fade-up" :style="{ animationDelay: delay }">
    <label class="field field-search">
      <span>搜索</span>
      <input
        :value="search"
        type="search"
        placeholder="标题 / 摘要 / 标签 / 正文关键词"
        @input="emit('update:search', $event.target.value)"
      />
    </label>

    <label class="field">
      <span>标签</span>
      <select :value="selectedTag" @change="emit('update:selectedTag', $event.target.value)">
        <option value="all">全部标签</option>
        <option v-for="tag in tagOptions" :key="tag" :value="tag">
          {{ tag }}
        </option>
      </select>
    </label>

    <label class="field">
      <span>状态</span>
      <select :value="selectedStatus" @change="emit('update:selectedStatus', $event.target.value)">
        <option value="all">全部状态</option>
        <option v-for="status in statusOptions" :key="status" :value="status">
          {{ status }}
        </option>
      </select>
    </label>
  </section>
</template>

<script setup>
defineProps({
  delay: {
    type: String,
    default: '0s'
  },
  search: {
    type: String,
    default: ''
  },
  selectedTag: {
    type: String,
    default: 'all'
  },
  selectedStatus: {
    type: String,
    default: 'all'
  },
  tagOptions: {
    type: Array,
    default: () => []
  },
  statusOptions: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['update:search', 'update:selectedTag', 'update:selectedStatus'])
</script>

<style scoped>
.toolbar {
  border-radius: 16px;
  padding: 0.95rem;
  display: grid;
  grid-template-columns: 1.8fr 1fr 1fr;
  gap: 0.8rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.field span {
  font-size: 0.8rem;
  color: var(--text-2);
}

.field input,
.field select {
  appearance: none;
  width: 100%;
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 0.64rem 0.72rem;
  font: inherit;
  color: var(--text-1);
  background: rgba(255, 255, 255, 0.87);
  transition: all 0.2s ease;
}

.field input:focus,
.field select:focus {
  outline: none;
  border-color: rgba(33, 108, 255, 0.62);
  box-shadow: 0 0 0 3px rgba(33, 108, 255, 0.12);
}

@media (max-width: 900px) {
  .toolbar {
    grid-template-columns: 1fr;
  }
}
</style>
