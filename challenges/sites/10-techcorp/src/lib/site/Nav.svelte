<script>
  import { page } from '$app/stores';

  let mobileOpen = $state(false);

  const links = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/services', label: 'Services' },
    { href: '/contact', label: 'Contact' }
  ];

  function isActive(href) {
    return $page.url.pathname === href;
  }
</script>

<header class="sticky top-0 z-40 border-b" style="background: var(--hunt-panel); border-color: var(--hunt-border);">
  <div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
    <a href="/" class="flex shrink-0 items-center gap-2.5">
      <span
        class="flex h-9 w-9 items-center justify-center rounded-lg text-sm font-bold text-white"
        style="background: linear-gradient(135deg, var(--hunt-accent) 0%, var(--tc-accent-2) 100%);"
      >TC</span>
      <span class="whitespace-nowrap text-lg font-bold tracking-tight" style="color: var(--hunt-fg);">
        TechCorp <span class="font-normal" style="color: var(--hunt-muted);">Solutions</span>
      </span>
    </a>

    <nav class="hidden items-center gap-8 text-sm md:flex">
      {#each links as link (link.href)}
        <a
          href={link.href}
          class="transition-opacity hover:opacity-70"
          style="color: {isActive(link.href) ? 'var(--hunt-accent)' : 'var(--hunt-fg)'}; font-weight: {isActive(link.href) ? '600' : '500'};"
        >{link.label}</a>
      {/each}
    </nav>

    <div class="flex items-center gap-3">
      <a
        href="/contact"
        class="hidden rounded-md px-4 py-2 text-sm font-semibold whitespace-nowrap text-white shadow-sm transition hover:opacity-90 sm:inline-block"
        style="background: var(--hunt-accent);"
      >Request a Demo</a>
      <button
        type="button"
        class="inline-flex h-9 w-9 items-center justify-center rounded-md border md:hidden"
        style="border-color: var(--hunt-border); color: var(--hunt-fg);"
        aria-label="Toggle navigation menu"
        aria-expanded={mobileOpen}
        onclick={() => (mobileOpen = !mobileOpen)}
      >
        {mobileOpen ? '✕' : '☰'}
      </button>
    </div>
  </div>

  {#if mobileOpen}
    <nav class="flex flex-col gap-1 border-t px-6 py-3 md:hidden" style="border-color: var(--hunt-border);">
      {#each links as link (link.href)}
        <a
          href={link.href}
          class="rounded-md px-2 py-2 text-sm font-medium"
          style="color: {isActive(link.href) ? 'var(--hunt-accent)' : 'var(--hunt-fg)'};"
          onclick={() => (mobileOpen = false)}
        >{link.label}</a>
      {/each}
      <a
        href="/contact"
        class="mt-1 rounded-md px-3 py-2 text-center text-sm font-semibold text-white"
        style="background: var(--hunt-accent);"
        onclick={() => (mobileOpen = false)}
      >Request a Demo</a>
    </nav>
  {/if}
</header>
