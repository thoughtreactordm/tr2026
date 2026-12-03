<script setup lang="ts">
const year = new Date().getFullYear();
</script>

<template>
  <footer class="tr-groove tr-footer-surface py-12">
    <div
      class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 sm:flex-row sm:px-8"
    >
      <div class="flex items-center gap-3.5">
        <TrLogo variant="mark" class="size-9 shrink-0" />
        <div>
          <!-- <p class="font-display text-lg leading-tight text-stone-100 uppercase">Thought Reactor</p> -->
          <p class="text-sm text-stone-500">
            &copy; {{ year }} Thought Reactor. All rights reserved.
          </p>
        </div>
      </div>

      <div
        class="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-bold text-stone-400"
      >
        <a
          href="https://github.com/thoughtreactordm/kleron"
          target="_blank"
          rel="noopener noreferrer"
          class="transition-colors hover:text-orange-400"
        >
          Kleron
        </a>
        <a
          href="https://oscine.app"
          target="_blank"
          rel="noopener noreferrer"
          class="transition-colors hover:text-orange-400"
        >
          Oscine
        </a>
        <a
          href="https://github.com/thoughtreactordm"
          target="_blank"
          rel="noopener noreferrer"
          class="transition-colors hover:text-orange-400"
        >
          GitHub
        </a>
        <a
          href="https://ghostdoor.itch.io"
          target="_blank"
          rel="noopener noreferrer"
          class="transition-colors hover:text-orange-400"
        >
          Ghostdoor
        </a>
      </div>
    </div>
  </footer>
</template>
