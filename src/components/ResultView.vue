<script setup>
defineProps({
  task: { type: String, required: true },
  step: { type: String, required: true },
})

const emit = defineEmits(['smaller', 'different', 'reset'])
</script>

<template>
  <div class="result-view">
    <div class="result-inner">

      <div class="task-block">
        <span class="label">Focus on this</span>
        <h2 class="task-text">{{ task }}</h2>
      </div>

      <div class="divider" />

      <div class="step-block">
        <span class="label">Your first step</span>
        <p class="step-text">{{ step }}</p>
      </div>

      <div class="actions">
        <button class="btn-smaller" @click="emit('smaller')">
          Make it smaller
        </button>
        <button class="btn-different" @click="emit('different')">
          Give me something else
        </button>
      </div>

      <button class="btn-reset" @click="emit('reset')">
        Start over
      </button>

    </div>
  </div>
</template>

<style scoped>
.result-view {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 1.5rem;
}

.result-inner {
  width: 100%;
  max-width: var(--max-width);
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.label {
  display: block;
  font-family: var(--font-body);
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-text-muted);
  margin-bottom: 0.65rem;
}

.task-block {
  display: flex;
  flex-direction: column;
}

.task-text {
  font-family: var(--font-display);
  font-size: clamp(1.6rem, 3.5vw, 2.2rem);
  font-weight: 300;
  color: var(--color-text);
  line-height: 1.25;
  letter-spacing: -0.01em;
}

.divider {
  height: 1px;
  background: var(--color-border);
}

.step-block {
  display: flex;
  flex-direction: column;
}

.step-text {
  font-family: var(--font-body);
  font-size: 1.15rem;
  font-weight: 400;
  color: var(--color-text);
  line-height: 1.6;
  padding: 1.1rem 1.25rem;
  background: var(--color-surface);
  border-radius: var(--radius);
  border-left: 3px solid var(--color-accent);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.btn-smaller {
  padding: 0.8rem 1.6rem;
  background: var(--color-secondary);
  color: #fff;
  font-size: 0.95rem;
  font-weight: 500;
  border-radius: 100px;
  transition: background 0.2s ease, transform 0.15s ease;
}

.btn-smaller:hover {
  background: var(--color-secondary-dark);
  transform: translateY(-1px);
}

.btn-smaller:active {
  transform: translateY(0);
}

.btn-different {
  padding: 0.8rem 1.6rem;
  background: transparent;
  color: var(--color-text-muted);
  font-size: 0.95rem;
  font-weight: 400;
  border-radius: 100px;
  border: 1.5px solid var(--color-border);
  transition: border-color 0.2s ease, color 0.2s ease, transform 0.15s ease;
}

.btn-different:hover {
  border-color: var(--color-text-muted);
  color: var(--color-text);
  transform: translateY(-1px);
}

.btn-different:active {
  transform: translateY(0);
}

.btn-reset {
  align-self: flex-start;
  background: none;
  color: var(--color-text-muted);
  font-size: 0.85rem;
  font-weight: 300;
  opacity: 0.6;
  text-decoration: underline;
  text-underline-offset: 3px;
  transition: opacity 0.2s ease;
  padding: 0.25rem 0;
}

.btn-reset:hover {
  opacity: 1;
}
</style>
