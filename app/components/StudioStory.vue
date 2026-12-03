<script setup lang="ts">
const principles = [
  {
    title: 'Human in the loop',
    body: 'Whether writing code with agents or curating a massive music library, the person at the keyboard stays in charge.'
  },
  {
    title: 'Own your work',
    body: 'Local-first files, repo-native data, and permanent media. Good software does not hold your work or taste hostage behind a subscription.'
  },
  {
    title: 'Craft without gimmicks',
    body: 'Real functional depth paired with interfaces that feel deliberate, legible, and pleasant to spend hours inside.'
  }
]
</script>

<template>
  <section id="studio" class="tr-groove tr-studio-surface py-20 sm:py-28">
    <div class="mx-auto max-w-6xl px-6 sm:px-8">
      <div class="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div class="lg:col-span-6">
          <h2 class="font-display text-4xl tracking-tight text-orange-500 sm:text-5xl">
            Where We Come From
          </h2>

          <div class="mt-6 space-y-5 text-base leading-relaxed text-stone-300 sm:text-lg">
            <p>
              Thought Reactor started over a decade ago in Florida as an independent game and
              digital media studio. Across game jams, experimental prototypes, and puzzle-driven
              releases, our focus was always the same: build things that respect the mind, skip the
              gimmicks, and reward curiosity.
            </p>
            <p class="text-stone-400">
              Our motto back then was
              <span class="font-bold text-stone-200">Engage. Entertain. Enlighten.</span> Today,
              the game side lives on under
              <a
                href="https://ghostdoor.itch.io"
                target="_blank"
                rel="noopener noreferrer"
                class="font-bold text-stone-100 underline decoration-orange-500/70 underline-offset-4 transition-colors hover:text-orange-400"
              >Ghostdoor</a>,
              while Thought Reactor returns as a dedicated software and platform studio, focused on
              developer environments, local-first desktop apps, and whatever AI-adjacent tools come
              next.
            </p>
          </div>
        </div>

        <div class="flex flex-col justify-center space-y-8 lg:col-span-6">
          <div
            v-for="item in principles"
            :key="item.title"
            class="flex items-stretch gap-5"
          >
            <div class="tr-pillar-bar shrink-0" aria-hidden="true" />
            <div>
              <h3 class="font-display text-2xl text-stone-100">
                {{ item.title }}
              </h3>
              <p class="mt-1.5 text-base leading-relaxed text-stone-400">
                {{ item.body }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Sister Games Brand: Ghostdoor -->
      <div
        id="games"
        class="tr-callout mt-16 flex flex-col items-start justify-between gap-5 rounded-xl px-6 py-6 sm:flex-row sm:items-center sm:px-8"
      >
        <div class="flex items-start gap-3.5 sm:items-center">
          <UIcon name="i-lucide-gamepad-2" class="mt-0.5 size-5 shrink-0 text-orange-400 sm:mt-0" />
          <p class="text-base text-stone-300">
            Looking for our indie games and Ludum Dare catalog? The game side now lives under
            <span class="font-bold text-stone-50">Ghostdoor</span> on Itch.io.
          </p>
        </div>

        <UButton
          to="https://ghostdoor.itch.io"
          target="_blank"
          rel="noopener noreferrer"
          color="neutral"
          variant="subtle"
          size="md"
          trailing-icon="i-lucide-arrow-up-right"
          class="shrink-0"
        >
          Ghostdoor on Itch.io
        </UButton>
      </div>
    </div>
  </section>
</template>
