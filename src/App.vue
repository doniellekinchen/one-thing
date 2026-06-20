<script setup>
import { ref } from 'vue'
import DumpView from './components/DumpView.vue'
import ResultView from './components/ResultView.vue'

const view = ref('dump') // 'dump' | 'loading' | 'result' | 'error'
const dump = ref('')
const task = ref('')
const step = ref('')
const errorMessage = ref('')

async function callAPI(body) {
  const res = await fetch('/api/pick-task', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const data = await res.json().catch(() => ({ error: 'Unexpected response' }))
  if (!res.ok) throw new Error(data.error || 'Something went wrong')
  return data
}

async function handleSubmit(text) {
  dump.value = text
  view.value = 'loading'
  try {
    const result = await callAPI({ mode: 'initial', dump: text })
    task.value = result.task
    step.value = result.step
    view.value = 'result'
  } catch (err) {
    errorMessage.value = err.message
    view.value = 'error'
  }
}

async function handleSmaller() {
  view.value = 'loading'
  try {
    const result = await callAPI({ mode: 'smaller', currentTask: task.value, currentStep: step.value })
    task.value = result.task
    step.value = result.step
    view.value = 'result'
  } catch (err) {
    errorMessage.value = err.message
    view.value = 'error'
  }
}

async function handleDifferent() {
  view.value = 'loading'
  try {
    const result = await callAPI({ mode: 'different', originalDump: dump.value, currentTask: task.value })
    task.value = result.task
    step.value = result.step
    view.value = 'result'
  } catch (err) {
    errorMessage.value = err.message
    view.value = 'error'
  }
}

function handleReset() {
  task.value = ''
  step.value = ''
  errorMessage.value = ''
  view.value = 'dump'
}
</script>

<template>
  <div class="app-shell">
    <Transition name="view-fade" mode="out-in">
      <DumpView
        v-if="view === 'dump'"
        key="dump"
        @submit="handleSubmit"
      />

      <div v-else-if="view === 'loading'" key="loading" class="loading-state">
        <span class="pulse-dot" />
      </div>

      <ResultView
        v-else-if="view === 'result'"
        key="result"
        :task="task"
        :step="step"
        @smaller="handleSmaller"
        @different="handleDifferent"
        @reset="handleReset"
      />

      <div v-else-if="view === 'error'" key="error" class="error-state">
        <p class="error-message">{{ errorMessage }}</p>
        <button class="error-retry" @click="handleReset">Go back</button>
      </div>
    </Transition>
  </div>
</template>

<style>
.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* loading */
.loading-state {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
}

.pulse-dot {
  display: block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--color-accent);
  animation: breathe 2.6s ease-in-out infinite;
}

@keyframes breathe {
  0%, 100% { opacity: 0.25; transform: scale(0.75); }
  50%       { opacity: 0.85; transform: scale(1.3); }
}

/* error */
.error-state {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 2rem;
  gap: 1.5rem;
}

.error-message {
  color: var(--color-text-muted);
  font-family: var(--font-body);
  font-size: 0.95rem;
  text-align: center;
  max-width: 380px;
}

.error-retry {
  background: none;
  color: var(--color-text-muted);
  font-size: 0.9rem;
  font-family: var(--font-body);
  text-decoration: underline;
  padding: 0.25rem;
}

.error-retry:hover {
  color: var(--color-text);
}

/* transitions */
.view-fade-enter-active {
  transition: opacity 0.55s ease, transform 0.55s ease;
}
.view-fade-leave-active {
  transition: opacity 0.3s ease;
}
.view-fade-enter-from {
  opacity: 0;
  transform: translateY(12px);
}
.view-fade-leave-to {
  opacity: 0;
}
</style>
