<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { withBase } from 'vitepress'
import { marked } from 'marked'

const props = defineProps<{
  title: string
  subtitle?: string
  gappsType?: 'vanilla' | 'gapps'
  jsonUrl: string
  changelogUrl?: string
  downloadUrl?: string
  installUrl: string
  fallbackDlUrl?: string
  hasBoot?: boolean
}>()

const loading = ref(true)
const errorMsg = ref('')
const filename = ref('Unknown')
const sizeMB = ref('Unknown')
const version = ref('N/A')
const buildDate = ref('')
const checksum = ref('')
const checksumLabel = ref('SHA-256')
const copiedChecksum = ref(false)
const downloadUrl = ref('')
const bootUrl = ref('')

const showChangelog = ref(false)
const changelogLoading = ref(false)
const changelogHtml = ref('')

const isLineage = computed(() => {
  return props.title.toUpperCase().includes('LINEAGE') || props.hasBoot === true
})

const resolvedInstallUrl = computed(() => withBase(props.installUrl))

function base64ToHex(b64: string): string {
  try {
    const raw = atob(b64)
    let hex = ''
    for (let i = 0; i < raw.length; i++) {
      hex += raw.charCodeAt(i).toString(16).padStart(2, '0')
    }
    return hex
  } catch {
    return b64
  }
}

onMounted(async () => {
  try {
    const response = await fetch(props.jsonUrl)
    if (!response.ok) throw new Error('Failed to load JSON')
    const data = await response.json()

    const build =
      data.response && Array.isArray(data.response)
        ? data.response[0]
        : Array.isArray(data)
          ? data[0]
          : data
    const fileInfo =
      build.files && Array.isArray(build.files) && build.files[0] ? build.files[0] : build

    const rawSize =
      fileInfo.size || (build.payload && build.payload[0] ? build.payload[0].FILE_SIZE : null)
    sizeMB.value = rawSize ? (Number(rawSize) / (1024 * 1024)).toFixed(2) : 'Unknown'

    let parsedVersion = build.version || fileInfo.version
    if (!parsedVersion && fileInfo.filename) {
      if (fileInfo.filename.toUpperCase().includes('YAAP')) {
        const parts = fileInfo.filename.split('-')
        if (parts.length > 1) parsedVersion = parts[1]
      } else if (fileInfo.filename.includes('lineage-')) {
        const match = fileInfo.filename.match(/lineage-([0-9.]+)-/)
        if (match) parsedVersion = match[1]
      }
    }
    version.value = parsedVersion || 'N/A'

    const rawDatetime = build.datetime || fileInfo.datetime || build.timestamp || fileInfo.timestamp
    if (rawDatetime && !Number.isNaN(Number(rawDatetime))) {
      const ts = Number(rawDatetime)
      buildDate.value = new Date(ts < 1e12 ? ts * 1000 : ts).toISOString().slice(0, 10)
    }

    if (fileInfo.sha256 || build.sha256) {
      checksumLabel.value = 'SHA-256'
      checksum.value = fileInfo.sha256 || build.sha256
    } else if (build.payload && build.payload[0] && build.payload[0].FILE_HASH) {
      checksumLabel.value = 'SHA-256'
      checksum.value = base64ToHex(build.payload[0].FILE_HASH)
    } else if (fileInfo.id || build.id) {
      checksumLabel.value = 'SHA-256'
      checksum.value = fileInfo.id || build.id
    } else if (fileInfo.md5 || build.md5) {
      checksumLabel.value = 'MD5'
      checksum.value = fileInfo.md5 || build.md5
    }

    filename.value = fileInfo.filename || 'Unknown'
    downloadUrl.value =
      props.downloadUrl ||
      fileInfo.url ||
      fileInfo.download ||
      build.download ||
      (props.fallbackDlUrl && fileInfo.filename ? props.fallbackDlUrl + fileInfo.filename : '')
    bootUrl.value = downloadUrl.value
      ? downloadUrl.value.substring(0, downloadUrl.value.lastIndexOf('/') + 1) + 'boot.img'
      : ''
  } catch (err: any) {
    errorMsg.value = err?.message || 'Unknown error'
  } finally {
    loading.value = false
  }
})

async function copyChecksum() {
  if (!checksum.value) return
  try {
    await navigator.clipboard.writeText(checksum.value)
    copiedChecksum.value = true
    setTimeout(() => {
      copiedChecksum.value = false
    }, 2000)
  } catch {
    // Ignore clipboard errors in unsupported contexts
  }
}

async function toggleChangelog() {
  if (showChangelog.value) {
    showChangelog.value = false
    return
  }
  showChangelog.value = true
  if (changelogHtml.value || !props.changelogUrl) return

  changelogLoading.value = true
  try {
    const res = await fetch(props.changelogUrl)
    if (!res.ok) throw new Error('Failed to fetch changelog')
    const text = await res.text()
    changelogHtml.value = await marked.parse(text)
  } catch {
    changelogHtml.value = '<div style="color: #ef4444;">Failed to fetch changelog.</div>'
  } finally {
    changelogLoading.value = false
  }
}
</script>

<template>
  <div class="live-rom-card">
    <div class="live-rom-card-header">
      <span class="live-rom-card-title">{{ title }}</span>
      <span v-if="subtitle" class="live-rom-card-subtitle">{{ subtitle }}</span>
      <span v-if="gappsType === 'gapps'" class="live-rom-card-gapps gapps-included">GApps Included</span>
      <span v-else-if="gappsType === 'vanilla'" class="live-rom-card-gapps gapps-vanilla">Vanilla</span>
      <div v-if="loading" class="live-rom-card-loader"></div>
    </div>

    <template v-if="loading">
      <div class="live-rom-card-info-container shimmer" style="height: 44px; margin-bottom: 0.75rem;"></div>
      <div class="live-rom-card-actions shimmer" style="height: 36px; width: 240px;"></div>
    </template>

    <template v-else-if="errorMsg">
      <div class="live-rom-card-info-container" style="flex-direction: column; gap: 0.25rem;">
        <div style="color: #ef4444; font-weight: 600; font-size: 0.88rem;">Failed to fetch latest build info</div>
        <div style="font-size: 0.78rem; color: var(--vp-c-text-2);">{{ errorMsg }}</div>
      </div>
      <div class="live-rom-card-actions">
        <a v-if="fallbackDlUrl" :href="fallbackDlUrl" class="changelog-btn brand" target="_blank" rel="noopener">
          Manual Download
        </a>
        <a :href="resolvedInstallUrl" class="changelog-btn alt">Install Guide</a>
      </div>
    </template>

    <template v-else>
      <div class="live-rom-card-info-container">
        <div class="live-rom-card-info-col" style="flex: 2; min-width: 220px;">
          <span class="live-rom-card-label">Latest Build</span>
          <span class="live-rom-card-filename">{{ filename }}</span>
        </div>
        <div class="live-rom-card-info-col">
          <span class="live-rom-card-label">Size</span>
          <span class="live-rom-card-value">{{ sizeMB }} MB</span>
        </div>
        <div class="live-rom-card-info-col">
          <span class="live-rom-card-label">Version</span>
          <span class="live-rom-card-value">{{ version }}</span>
        </div>
        <div v-if="buildDate" class="live-rom-card-info-col">
          <span class="live-rom-card-label">Build Date</span>
          <span class="live-rom-card-value">{{ buildDate }}</span>
        </div>
      </div>

      <div v-if="checksum" class="live-rom-card-checksum-row">
        <div class="live-rom-card-label-row">
          <span class="live-rom-card-label">{{ checksumLabel }}</span>
          <span v-if="copiedChecksum" class="checksum-copied-badge">Copied!</span>
        </div>
        <button
          class="checksum-copy-btn"
          type="button"
          title="Click to copy"
          @click="copyChecksum"
        >
          <span>{{ checksum }}</span>
        </button>
      </div>

      <div class="live-rom-card-actions">
        <template v-if="isLineage">
          <a :href="downloadUrl" class="changelog-btn brand" target="_blank" rel="noopener">ROM</a>
          <a :href="bootUrl" class="changelog-btn alt" target="_blank" rel="noopener">Boot</a>
        </template>
        <template v-else>
          <a :href="downloadUrl" class="changelog-btn brand" target="_blank" rel="noopener">Download</a>
        </template>

        <button v-if="changelogUrl" class="changelog-btn alt" type="button" @click="toggleChangelog">
          Changelog
        </button>
        <a :href="resolvedInstallUrl" class="changelog-btn alt">Install Guide</a>
      </div>

      <div v-if="showChangelog" class="dynamic-view-container">
        <div class="dynamic-view-header">
          <strong>Release Notes</strong>
          <button class="dynamic-view-close" type="button" @click="showChangelog = false">&times;</button>
        </div>
        <div v-if="changelogLoading">Fetching changelog...</div>
        <div v-else class="vp-doc" v-html="changelogHtml"></div>
      </div>
    </template>
  </div>
</template>
