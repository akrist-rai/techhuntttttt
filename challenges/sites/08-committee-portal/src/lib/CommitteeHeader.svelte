<!--
  Shared header for all four committee-portal pages (index, /portal,
  /devportal, /orgchart) — same chip + wordmark + cross-page nav
  everywhere, so hopping between the three challenges doesn't reset the
  "this is one tool with years of use behind it" feel. Local to this
  site only (not @techhunt/ui) since the other sites don't share this
  layout shape.
-->
<script>
  let { chip = "", subtitle = "", active = "" } = $props();

  const links = [
    { href: "/", label: "Home", key: "home" },
    { href: "/portal", label: "Portal", key: "portal" },
    { href: "/devportal", label: "Dev Notes", key: "devportal" },
    { href: "/orgchart", label: "Org Chart", key: "orgchart" },
  ];
</script>

<header class="border-b px-6 py-5" style="border-color: var(--hunt-border);">
  <div class="mx-auto flex max-w-4xl flex-wrap items-start justify-between gap-4">
    <div>
      <span class="chip chip--accent">{chip}</span>
      <h1
        class="mt-2 uppercase"
        style="font-family: var(--disp-c); font-size: clamp(20px,3.6vw,30px); letter-spacing: .01em;"
      >
        Ridgeline Valley Tech Committee
      </h1>
      {#if subtitle}
        <p class="mt-1 text-xs" style="color: var(--hunt-muted); font-family: var(--mono-c);">
          {subtitle}
        </p>
      {/if}
    </div>
    <nav
      class="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-[11px] uppercase tracking-widest"
      style="font-family: var(--mono-c);"
    >
      {#each links as link (link.key)}
        <a
          href={link.href}
          aria-current={active === link.key ? "page" : undefined}
          style="color: {active === link.key
            ? 'var(--hunt-accent)'
            : 'var(--hunt-muted)'}; border-bottom: 1px solid {active === link.key
            ? 'var(--hunt-accent)'
            : 'transparent'}; padding-bottom: 2px;"
        >
          {link.label}
        </a>
      {/each}
    </nav>
  </div>
</header>
