<script setup>
import { ref } from 'vue'

const emit = defineEmits(['submit'])

const text = ref('')

function handleSubmit() {
  if (!text.value.trim()) return
  emit('submit', text.value.trim())
}
</script>

<template>
  <div class="dump-view">
    <div class="dump-inner">
      <header class="dump-header">
        <h1 class="heading">What's on your plate?</h1>
        <p class="subtext">Write it all out. No order needed.</p>
      </header>

      <textarea
        v-model="text"
        class="dump-area"
        placeholder="Tasks, worries, things you've been putting off — write it however it comes out."
        autofocus
        @keydown.meta.enter="handleSubmit"
        @keydown.ctrl.enter="handleSubmit"
      />

      <button
        class="submit-btn"
        :disabled="!text.trim()"
        @click="handleSubmit"
      >
        Help me start
      </button>

      <p class="hint">⌘↵ to submit</p>
    </div>
  </div>
</template>

<style scoped>
.dump-view {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 1.5rem;
}

.dump-inner {
  width: 100%;
  max-width: var(--max-width);
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

.dump-header {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.heading {
  font-family: var(--font-display);
  font-size: clamp(1.75rem, 4vw, 2.4rem);
  font-weight: 300;
  color: var(--color-text);
  line-height: 1.2;
  letter-spacing: -0.01em;
}

.subtext {
  font-family: var(--font-body);
  font-size: 1rem;
  font-weight: 300;
  color: var(--color-text-muted);
}

.dump-area {
  width: 100%;
  min-height: 280px;
  padding: 1.25rem 1.25rem;
  background: var(--color-bg);
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius);
  font-size: 1rem;
  font-weight: 300;
  line-height: 1.7;
  color: var(--color-text);
  resize: vertical;
  transition: border-color 0.2s ease;
}

.dump-area::placeholder {
  color: var(--color-text-muted);
  opacity: 0.65;
}

.dump-area:focus {
  border-color: var(--color-accent);
}

.submit-btn {
  align-self: flex-start;
  padding: 0.85rem 2rem;
  background: var(--color-accent);
  color: #fff;
  font-size: 1rem;
  font-weight: 500;
  border-radius: 100px;
  letter-spacing: 0.01em;
  transition: background 0.2s ease, opacity 0.2s ease, transform 0.15s ease;
}

.submit-btn:hover:not(:disabled) {
  background: var(--color-accent-dark);
  transform: translateY(-1px);
}

.submit-btn:active:not(:disabled) {
  transform: translateY(0);
}

.submit-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.hint {
  font-size: 0.8rem;
  color: var(--color-text-muted);
  opacity: 0.6;
  font-weight: 300;
}
</style>
