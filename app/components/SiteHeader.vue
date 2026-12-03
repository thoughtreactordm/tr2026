<script setup lang="ts">
const navLinks = [
  { label: 'Projects', href: '#projects' },
  { label: 'Studio', href: '#studio' },
  { label: 'Games', href: '#games' }
]

const isScrolled = ref(false)

function updateScrolled() {
  isScrolled.value = window.scrollY > 40
}

onMounted(() => {
  updateScrolled()
  window.addEventListener('scroll', updateScrolled, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateScrolled)
})
</script>

<template>
  <header class="sticky top-0 z-40">
    <div class="tr-header-feather" aria-hidden="true" />
    <div class="tr-top-bar h-1 w-full" aria-hidden="true" />
    <div
      class="mx-auto flex max-w-6xl items-center justify-between px-6 transition-[padding] duration-200 sm:px-8"
      :class="isScrolled ? 'py-3' : 'py-5'"
    >
      <a
        href="#top"
        class="group inline-flex items-center rounded-md transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
        :class="isScrolled ? 'gap-2.5 sm:gap-3' : 'gap-3 sm:gap-3.5'"
        aria-label="Thought Reactor Home"
      >
        <TrLogo
          variant="mark"
          class="shrink-0 transition-all duration-200 group-hover:scale-[1.04]"
          :class="isScrolled ? 'size-9 sm:size-10' : 'size-11 sm:size-13'"
        />
        <span
          class="font-display whitespace-nowrap uppercase leading-none tracking-wide text-stone-50 transition-all duration-200"
          :class="isScrolled ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'"
        >
          Thought Reactor
        </span>
      </a>

      <nav class="flex items-center gap-2 sm:gap-3" aria-label="Primary">
        <a
          v-for="item in navLinks"
          :key="item.href"
          :href="item.href"
          class="hidden rounded-md px-3.5 py-2 text-base font-bold text-stone-200 transition-colors hover:text-orange-400 sm:inline-flex"
        >
          {{ item.label }}
        </a>

        <UButton
          to="https://github.com/thoughtreactordm"
          target="_blank"
          rel="noopener noreferrer"
          color="neutral"
          variant="subtle"
          size="md"
          icon="i-simple-icons-github"
          class="ml-1"
        >
          GitHub
        </UButton>
      </nav>
    </div>
  </header>
</template>
