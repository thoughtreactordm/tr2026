<template>
  <div
    id="top"
    class="relative isolate min-h-dvh bg-stone-950 text-stone-200 selection:bg-orange-500/30 selection:text-orange-100"
  >
    <!-- Seamless top pattern + ember wash spanning header down into hero -->
    <div
      class="tr-top-pattern pointer-events-none absolute inset-x-0 top-0 -z-10 h-[46rem]"
      aria-hidden="true"
    />
    <div
      class="tr-hero-wash pointer-events-none absolute inset-x-0 top-0 -z-10 h-[46rem]"
      aria-hidden="true"
    />

    <SiteHeader />

    <main>
      <!-- Hero -->
      <section class="py-20 sm:py-28 lg:py-32">
        <div class="mx-auto max-w-6xl px-6 sm:px-8">
          <div class="max-w-3xl">
            <h1
              class="font-display text-balance text-5xl leading-[1.05] tracking-tight text-stone-50 sm:text-6xl lg:text-7xl"
            >
              Software built for minds that like to
              <span class="text-[#ea580c]">stay engaged.</span>
            </h1>

            <p class="mt-6 max-w-2xl text-lg leading-relaxed text-stone-300 sm:text-xl">
              Thought Reactor builds focused desktop apps and developer tools designed for people
              who care about craft and ownership.
            </p>

            <p class="mt-6 max-w-2xl text-lg leading-relaxed text-[#ea580c] sm:text-xl">
              <span class="text-stone-300">Software should be human first.</span> Not AI first.
            </p>

            <div class="mt-10 flex flex-wrap items-center gap-4">
              <UButton
                to="#projects"
                color="primary"
                variant="solid"
                size="lg"
                trailing-icon="i-lucide-arrow-down"
              >
                See the software
              </UButton>
              <UButton
                to="https://github.com/thoughtreactordm"
                target="_blank"
                rel="noopener noreferrer"
                color="neutral"
                variant="subtle"
                size="lg"
                icon="i-simple-icons-github"
              >
                @thoughtreactordm
              </UButton>
            </div>
          </div>
        </div>
      </section>

      <ProductShowcase />
      <StudioStory />
    </main>

    <SiteFooter />
  </div>
</template>
