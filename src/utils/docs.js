function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function parseValue(rawValue) {
  const value = rawValue.trim()

  if (value === 'true') return true
  if (value === 'false') return false

  if (value.startsWith('[') && value.endsWith(']')) {
    return value
      .slice(1, -1)
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean)
  }

  return value
}

function splitParts(filePath) {
  return filePath.replace(/\\/g, '/').split('/').filter(Boolean)
}

function findRootIndex(parts) {
  return parts.indexOf('context')
}

export function parseFrontMatter(raw) {
  const text = raw.replace(/\r\n/g, '\n')

  if (!text.startsWith('---\n')) {
    return { metadata: {}, body: text.trim() }
  }

  const closingIndex = text.indexOf('\n---\n', 4)
  if (closingIndex === -1) {
    return { metadata: {}, body: text.trim() }
  }

  const block = text.slice(4, closingIndex)
  const body = text.slice(closingIndex + 5).trim()
  const metadata = {}

  for (const line of block.split('\n')) {
    const sepIndex = line.indexOf(':')
    if (sepIndex === -1) continue

    const key = line.slice(0, sepIndex).trim()
    const value = line.slice(sepIndex + 1)
    metadata[key] = parseValue(value)
  }

  return { metadata, body }
}

function inferCategory(filePath) {
  const parts = splitParts(filePath)
  const rootIndex = findRootIndex(parts)
  if (rootIndex === -1 || rootIndex + 1 >= parts.length) return 'best-practices'
  return parts[rootIndex + 1]
}

function inferPackageName(filePath) {
  const parts = splitParts(filePath)
  const rootIndex = findRootIndex(parts)
  if (rootIndex === -1 || rootIndex + 2 >= parts.length) return 'unknown'
  return parts[rootIndex + 2]
}

function inferSlug(filePath) {
  const category = inferCategory(filePath)
  const packageName = inferPackageName(filePath)
  return `${category}--${packageName}`
}

function normalizeTags(value) {
  if (Array.isArray(value)) return value.map((item) => String(item).trim()).filter(Boolean)
  if (typeof value !== 'string') return []
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
}

function inlineFormat(text) {
  return text
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
}

export function markdownToHtml(raw) {
  const escaped = escapeHtml(raw)
  const codeBlocks = []

  let text = escaped.replace(/```([\w-]*)\n([\s\S]*?)```/g, (_, lang, code) => {
    const token = `__CODE_BLOCK_${codeBlocks.length}__`
    const language = lang ? `<span class="md-lang">${lang}</span>` : ''
    codeBlocks.push(`<pre class="md-code">${language}<code>${code.trim()}</code></pre>`)
    return token
  })

  const rows = text.split('\n')
  const htmlRows = []
  let inList = false

  for (const row of rows) {
    const line = row.trim()

    if (!line) {
      if (inList) {
        htmlRows.push('</ul>')
        inList = false
      }
      continue
    }

    if (line.startsWith('### ')) {
      if (inList) {
        htmlRows.push('</ul>')
        inList = false
      }
      htmlRows.push(`<h3>${inlineFormat(line.slice(4))}</h3>`)
      continue
    }

    if (line.startsWith('## ')) {
      if (inList) {
        htmlRows.push('</ul>')
        inList = false
      }
      htmlRows.push(`<h2>${inlineFormat(line.slice(3))}</h2>`)
      continue
    }

    if (line.startsWith('# ')) {
      if (inList) {
        htmlRows.push('</ul>')
        inList = false
      }
      htmlRows.push(`<h1>${inlineFormat(line.slice(2))}</h1>`)
      continue
    }

    if (line.startsWith('- ')) {
      if (!inList) {
        htmlRows.push('<ul>')
        inList = true
      }
      htmlRows.push(`<li>${inlineFormat(line.slice(2))}</li>`)
      continue
    }

    if (inList) {
      htmlRows.push('</ul>')
      inList = false
    }

    htmlRows.push(`<p>${inlineFormat(line)}</p>`)
  }

  if (inList) {
    htmlRows.push('</ul>')
  }

  let html = htmlRows.join('\n')
  for (let i = 0; i < codeBlocks.length; i += 1) {
    html = html.replace(`__CODE_BLOCK_${i}__`, codeBlocks[i])
  }

  return html
}

const installBasePathByCategory = {
  agents: '~/.opencode/agents',
  skills: '~/.opencode/skills',
  plugins: '~/.opencode/plugins',
  mcp: '~/.opencode/mcp'
}

function normalizeInstallPath(category, packageName, metadata) {
  const explicit = metadata.installPath || metadata.install_path
  if (explicit) return String(explicit).trim()
  const base = installBasePathByCategory[category]
  if (!base) return ''
  return `${base}/${packageName}`
}

function normalizeDownloadUrl(category, packageName, needsInstall) {
  if (!needsInstall) return ''
  return `/downloads/${category}/${packageName}.zip`
}

export function normalizeDoc(filePath, raw) {
  const { metadata, body } = parseFrontMatter(raw)
  const category = metadata.category || inferCategory(filePath)
  const needsInstall = ['agents', 'skills', 'plugins', 'mcp'].includes(category)
  const packageName = inferPackageName(filePath)
  const installPath = normalizeInstallPath(category, packageName, metadata)
  const downloadUrl = normalizeDownloadUrl(category, packageName, needsInstall)

  const paragraphs = body.split(/\n\s*\n/).map((item) => item.trim()).filter(Boolean)
  const summary = metadata.summary || paragraphs[0] || '暂无摘要'

  return {
    id: inferSlug(filePath),
    packageName,
    category,
    title: metadata.title || inferSlug(filePath),
    tags: normalizeTags(metadata.tags),
    status: metadata.status || 'draft',
    updated: metadata.updated || '1970-01-01',
    author: metadata.author || 'unknown',
    downloadUrl,
    installPath,
    needsInstall,
    summary,
    body
  }
}
