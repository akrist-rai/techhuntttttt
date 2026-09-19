<script>
  let { eyebrow = '', title = '', subtitle = '' } = $props();
</script>

<section
  class="border-b px-6 py-16 text-center sm:py-20"
  style="background: linear-gradient(180deg, color-mix(in srgb, var(--hunt-accent) 6%, var(--hunt-bg)) 0%, var(--hunt-bg) 100%); border-color: var(--hunt-border);"
>
  <div class="mx-auto max-w-2xl">
    {#if eyebrow}
      <p class="text-xs font-bold tracking-widest uppercase" style="color: var(--hunt-accent);">{eyebrow}</p>
    {/if}
    <h1 class="mt-3 text-3xl font-bold sm:text-4xl" style="color: var(--hunt-fg);">{title}</h1>
    {#if subtitle}
      <p class="mt-4 text-base leading-relaxed sm:text-lg" style="color: var(--hunt-muted);">{subtitle}</p>
    {/if}
  </div>
</section>
