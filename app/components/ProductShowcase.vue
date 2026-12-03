<script setup lang="ts">
const kleronHighlights = [
  'Chat or Editor mode with dockable panels',
  'Isolated git worktrees and inline diff cards',
  'Repo-native Kanban board and Obsidian-compatible wiki',
  'Works with Claude, Codex, Cursor, Kiro, Antigravity & Ollama'
]

const oscineHighlights = [
  'Tunedeck and explainable Discover recipes',
  '12-band parametric EQ and synced lyrics',
  'CD ripping to FLAC with MusicBrainz matching',
  'Accessible themes and full token customization'
]
</script>

<template>
  <section id="projects" class="tr-groove py-20 sm:py-28">
    <div class="mx-auto max-w-6xl px-6 sm:px-8">
      <div class="mb-12 max-w-2xl">
        <h2 class="font-display text-4xl tracking-tight text-orange-500 sm:text-5xl">
          What We're Building
        </h2>
        <p class="mt-3 text-base leading-relaxed text-stone-400 sm:text-lg">
          Desktop software and developer platforms built in the open, shaped for people who want
          depth without giving up control.
        </p>
      </div>

      <div class="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <!-- Kleron -->
        <article class="tr-card flex flex-col justify-between rounded-xl p-8 sm:p-9">
          <div>
            <div class="flex items-center gap-4">
              <div class="tr-icon-surface flex size-13 shrink-0 items-center justify-center rounded-lg">
                <KleronMark class="size-7 text-amber-400" />
              </div>
              <div>
                <h3 class="font-display text-3xl leading-none text-stone-50">
                  Kleron
                </h3>
                <p class="mt-1 text-sm font-bold text-orange-400">
                  A workshop, not a factory.
                </p>
              </div>
            </div>

            <p class="mt-6 text-base leading-relaxed text-stone-300">
              An agentic development environment built for human engagement. Work by hand, pair with
              an agent, or hand whole cards off while seeing every step, every diff, and every
              branch before anything lands. You stay the engineer.
            </p>

            <div class="tr-divider my-6" aria-hidden="true" />

            <ul class="space-y-2.5 text-sm leading-relaxed text-stone-300">
              <li
                v-for="item in kleronHighlights"
                :key="item"
                class="flex items-baseline gap-3"
              >
                <span class="size-1.5 shrink-0 translate-y-[-1px] rounded-full bg-[#da4917]" aria-hidden="true" />
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>

          <div class="mt-8">
            <div class="tr-divider mb-6" aria-hidden="true" />
            <p class="text-xs font-semibold text-stone-500">
              Windows · Linux · macOS (Apple Silicon) · Pre-1.0
            </p>
            <div class="mt-4 flex flex-wrap items-center gap-3">
              <UButton
                to="https://github.com/thoughtreactordm/kleron"
                target="_blank"
                rel="noopener noreferrer"
                color="primary"
                variant="solid"
                size="md"
                icon="i-simple-icons-github"
                trailing-icon="i-lucide-arrow-up-right"
              >
                Explore Kleron
              </UButton>
            </div>
          </div>
        </article>

        <!-- Oscine -->
        <article class="tr-card flex flex-col justify-between rounded-xl p-8 sm:p-9">
          <div>
            <div class="flex items-center gap-4">
              <div class="tr-icon-surface flex size-13 shrink-0 items-center justify-center rounded-lg">
                <OscineMark class="size-7" />
              </div>
              <div>
                <h3 class="font-display text-3xl leading-none text-stone-50">
                  Oscine
                </h3>
                <p class="mt-1 text-sm font-bold text-orange-400">
                  A future-forward music player.
                </p>
              </div>
            </div>

            <p class="mt-6 text-base leading-relaxed text-stone-300">
              A local music and podcast player for people who already own their library. The data
              layer and control of a classic power-user app, paired with a modern interface and zero
              subscription lock-in.
            </p>

            <div class="tr-divider my-6" aria-hidden="true" />

            <ul class="space-y-2.5 text-sm leading-relaxed text-stone-300">
              <li
                v-for="item in oscineHighlights"
                :key="item"
                class="flex items-baseline gap-3"
              >
                <span class="size-1.5 shrink-0 translate-y-[-1px] rounded-full bg-[#da4917]" aria-hidden="true" />
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>

          <div class="mt-8">
            <div class="tr-divider mb-6" aria-hidden="true" />
            <p class="text-xs font-semibold text-stone-500">
              Windows · Linux · Free &amp; Open Source
            </p>
            <div class="mt-4 flex flex-wrap items-center gap-3">
              <UButton
                to="https://oscine.app"
                target="_blank"
                rel="noopener noreferrer"
                color="primary"
                variant="solid"
                size="md"
                trailing-icon="i-lucide-arrow-up-right"
              >
                Visit oscine.app
              </UButton>
              <UButton
                to="https://github.com/thoughtreactordm/oscine"
                target="_blank"
                rel="noopener noreferrer"
                color="neutral"
                variant="subtle"
                size="md"
                icon="i-simple-icons-github"
              >
                Source
              </UButton>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
