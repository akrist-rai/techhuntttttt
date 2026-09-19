<script>
  import { HuntFlagForm } from "@techhunt/ui";
  import nightCity from "$lib/assets/night-city.jpg";
  import { PUBLIC_HUB_ORIGIN } from "$env/static/public";
</script>

<svelte:head>
  <title>Ironclad CRM — Partner Portal</title>
  <meta
    name="description"
    content="Ironclad CRM: audited, hardened relationship management for enterprises that take risk seriously. Mostly modern."
  />
</svelte:head>

<header
  class="sticky top-0 z-30 border-b backdrop-blur"
  style="background: rgba(7,11,20,0.85); border-color: var(--hunt-border);"
>
  <nav class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
    <div class="flex items-center gap-2.5">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 2 L20 5 V11 C20 16.2 16.4 20.2 12 22 C7.6 20.2 4 16.2 4 11 V5 Z"
          stroke="var(--hunt-accent)"
          stroke-width="1.4"
          fill="rgba(205,164,77,0.12)"
        />
        <path
          d="M8.7 12 L10.8 14.1 L15.3 9"
          stroke="var(--hunt-accent)"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
      <span class="text-lg font-semibold tracking-tight" style="color: var(--hunt-fg);">
        Ironclad<span style="color: var(--hunt-accent);">CRM</span>
      </span>
    </div>
    <div class="hidden items-center gap-8 text-sm font-medium sm:flex" style="color: var(--hunt-muted);">
      <span>Platform</span>
      <span>Solutions</span>
      <span>Security</span>
      <span>Pricing</span>
    </div>
    <a
      href="#access"
      class="rounded-md px-4 py-2 text-sm font-semibold transition-opacity hover:opacity-90"
      style="background: var(--hunt-accent); color: var(--hunt-accent-fg);"
    >
      Partner Sign-In
    </a>
  </nav>
</header>

<section class="relative overflow-hidden">
  <img src={nightCity} alt="" class="absolute inset-0 h-full w-full object-cover opacity-40" />
  <svg class="absolute inset-0 h-full w-full opacity-[0.12]" aria-hidden="true">
    <defs>
      <pattern id="hero-grid" width="42" height="42" patternUnits="userSpaceOnUse">
        <path d="M 42 0 L 0 0 0 42" fill="none" stroke="var(--hunt-accent)" stroke-width="0.5" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#hero-grid)" />
  </svg>
  <div
    class="absolute inset-0"
    style="background: linear-gradient(180deg, rgba(6,9,16,0.55), rgba(6,9,16,0.93) 65%, var(--hunt-bg) 100%);"
  ></div>

  <div class="relative mx-auto max-w-6xl px-6 py-24 text-center sm:py-32">
    <span
      class="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-widest"
      style="border-color: var(--hunt-accent); color: var(--hunt-accent);"
    >
      Trusted Enterprise Infrastructure Since 2011
    </span>
    <h1 class="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl" style="color: var(--hunt-fg);">
      Relationship management, built like a vault.
    </h1>
    <p class="mx-auto mt-5 max-w-2xl text-lg leading-relaxed" style="color: var(--hunt-muted);">
      Ironclad CRM gives revenue teams at the world's most risk-averse enterprises a single pane
      of glass for partner relationships — audited, hardened, and (mostly) modern.
    </p>
    <div class="mt-9 flex flex-wrap items-center justify-center gap-4">
      <a
        href="#access"
        class="rounded-md px-6 py-3 text-sm font-semibold shadow-lg transition-opacity hover:opacity-90"
        style="background: var(--hunt-accent); color: var(--hunt-accent-fg);"
      >
        Access Partner Portal
      </a>
      <a
        href="#notice"
        class="rounded-md border px-6 py-3 text-sm font-semibold"
        style="border-color: var(--hunt-border); color: var(--hunt-fg);"
      >
        Read System Notice
      </a>
    </div>
  </div>
</section>

<section class="border-y py-8" style="border-color: var(--hunt-border); background: var(--hunt-panel);">
  <div class="mx-auto max-w-6xl px-6">
    <p class="text-center text-[11px] font-semibold uppercase tracking-widest" style="color: var(--hunt-muted);">
      Trusted by risk, legal &amp; procurement teams at
    </p>
    <div
      class="mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm font-bold uppercase tracking-wide"
      style="color: var(--hunt-muted);"
    >
      <span>Meridian Capital Partners</span>
      <span>Northgate Logistics</span>
      <span>Vantage Holdings</span>
      <span>Praetorian Industrial</span>
      <span>Colston &amp; Reeve LLP</span>
      <span>Barrowmere Group</span>
    </div>
  </div>
</section>

<section id="notice" class="mx-auto max-w-6xl px-6 py-12">
  <div
    class="flex gap-3 rounded-lg border p-4 text-sm"
    style="border-color: var(--hunt-border); border-left: 4px solid var(--hunt-accent); background: var(--hunt-panel);"
  >
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" class="mt-0.5 shrink-0" aria-hidden="true">
      <path d="M12 3 L22 20 H2 Z" stroke="var(--hunt-accent)" stroke-width="1.5" stroke-linejoin="round" />
      <path d="M12 9 V14" stroke="var(--hunt-accent)" stroke-width="1.5" stroke-linecap="round" />
      <circle cx="12" cy="17" r="1" fill="var(--hunt-accent)" />
    </svg>
    <div>
      <p class="font-semibold" style="color: var(--hunt-fg);">
        System Notice — Auth Module Modernization (ETA: "this quarter")
      </p>
      <p class="mt-1" style="color: var(--hunt-muted);">
        Heads up: partner sign-in below still runs on the module a contractor shipped us in 2019.
        Platform team has it flagged for replacement — genuinely on the roadmap this time — but
        until then, please be patient with whatever that is. — Eng
      </p>
    </div>
  </div>
</section>

<section class="mx-auto max-w-6xl px-6 py-6 pb-16">
  <h2 class="text-center text-2xl font-bold" style="color: var(--hunt-fg);">
    Why enterprises choose Ironclad
  </h2>
  <p class="mx-auto mt-2 max-w-xl text-center text-sm" style="color: var(--hunt-muted);">
    Three things procurement will actually ask about.
  </p>

  <div class="mt-8 grid gap-6 sm:grid-cols-3">
    <div class="rounded-lg border p-6" style="border-color: var(--hunt-border); background: var(--hunt-panel);">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4" y="3" width="16" height="18" rx="2" stroke="var(--hunt-accent)" stroke-width="1.4" />
        <path d="M8 8h8M8 12h8M8 16h5" stroke="var(--hunt-accent)" stroke-width="1.4" stroke-linecap="round" />
      </svg>
      <h3 class="mt-4 font-semibold" style="color: var(--hunt-fg);">Audit-grade logging</h3>
      <p class="mt-2 text-sm leading-relaxed" style="color: var(--hunt-muted);">
        Every read, write, and export tracked and retained — because your compliance team asked
        nicely, twice.
      </p>
    </div>
    <div class="rounded-lg border p-6" style="border-color: var(--hunt-border); background: var(--hunt-panel);">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="8" r="3.2" stroke="var(--hunt-accent)" stroke-width="1.4" />
        <path d="M5 20c0-3.5 3.2-6 7-6s7 2.5 7 6" stroke="var(--hunt-accent)" stroke-width="1.4" stroke-linecap="round" />
      </svg>
      <h3 class="mt-4 font-semibold" style="color: var(--hunt-fg);">Granular access control</h3>
      <p class="mt-2 text-sm leading-relaxed" style="color: var(--hunt-muted);">
        Role-based permissions down to the field level. Yes, even that one field legal is worried
        about.
      </p>
    </div>
    <div class="rounded-lg border p-6" style="border-color: var(--hunt-border); background: var(--hunt-panel);">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="10" width="18" height="8" rx="1.5" stroke="var(--hunt-accent)" stroke-width="1.4" />
        <circle cx="8" cy="14" r="1.4" fill="var(--hunt-accent)" />
        <path d="M12 14h6" stroke="var(--hunt-accent)" stroke-width="1.4" stroke-linecap="round" />
      </svg>
      <h3 class="mt-4 font-semibold" style="color: var(--hunt-fg);">Enterprise SSO</h3>
      <p class="mt-2 text-sm leading-relaxed" style="color: var(--hunt-muted);">
        SAML, OIDC, the works — on the roadmap right alongside the sign-in rewrite below.
      </p>
    </div>
  </div>
</section>

<section id="access" class="mx-auto max-w-6xl px-6 py-16">
  <div class="mx-auto max-w-xl">
    <h2 class="text-center text-2xl font-bold" style="color: var(--hunt-fg);">Partner Sign-In</h2>
    <p class="mt-2 text-center text-sm" style="color: var(--hunt-muted);">
      The polished part of the site stops here. You have been warned.
    </p>

    <div
      class="legacy-shell mt-8 p-4"
      style="
        --hunt-bg: #ece9d8;
        --hunt-fg: #1a1a1a;
        --hunt-muted: #52504a;
        --hunt-panel: #d4d0c8;
        --hunt-border: #6f6d5f;
        --hunt-input-bg: #ffffff;
        --hunt-accent: #1c5fa8;
        --hunt-accent-fg: #ffffff;
        --hunt-success: #056b06;
        --hunt-danger: #a70000;
        background: var(--hunt-panel);
        border: 2px solid var(--hunt-border);
        box-shadow: inset 0 1px 0 #fff, 3px 3px 0 rgba(0, 0, 0, 0.25);
        font-family: Tahoma, Verdana, 'MS Sans Serif', sans-serif;
      "
    >
      <div class="flex items-center justify-between border-b pb-2" style="border-color: var(--hunt-border);">
        <span class="text-xs font-bold" style="color: var(--hunt-fg);">
          IroncladAuth&trade; Legacy Sign-In Module
        </span>
        <span
          class="px-1.5 py-0.5 text-[10px] font-bold"
          style="background: var(--hunt-accent); color: var(--hunt-accent-fg); border: 1px solid #14406f;"
        >
          v2.3.1
        </span>
      </div>

      <div class="mt-3 border p-3" style="background: var(--hunt-input-bg); border-color: var(--hunt-border);">
        <h3 class="text-[10px] font-bold uppercase tracking-wide" style="color: var(--hunt-accent);">
          Vendor credit
        </h3>
        <p class="mt-2 text-xs leading-relaxed" style="color: var(--hunt-fg);">
          Login module originally built by <b>R. Falkenrath</b> (contract, 2019) — hobbyist
          projects and the occasional consulting gig, usually pushed to a personal GitHub under
          the handle <b>rfalk-dev</b> when there's time between client work. Ironclad never got
          the source handed over formally, so if you're debugging this, it's probably out there
          somewhere under that name.
        </p>
        <p class="mt-2 text-[11px]" style="color: var(--hunt-muted);">
          (Most of that handle's pinned repos are just his own side projects — a "fight-club" fan
          page, something called "the-gate-of-truth" — nothing to do with us. The one you actually
          want isn't a tribute site.)
        </p>
      </div>

      <div class="mt-4">
        <HuntFlagForm slug="legacy-login" hubOrigin={PUBLIC_HUB_ORIGIN} />
      </div>

      <p class="mt-3 border-t pt-2 text-center text-[10px]" style="border-color: var(--hunt-border); color: var(--hunt-muted);">
        Powered by IroncladAuth&trade; v2.3.1 &middot; Best viewed in Internet Explorer 8 or
        Firefox 3.6 &middot; [UNDER CONSTRUCTION]
      </p>
    </div>
  </div>
</section>

<section class="mx-auto max-w-6xl px-6 py-16">
  <h2 class="text-2xl font-bold" style="color: var(--hunt-fg);">Platform changelog</h2>
  <ul class="mt-6 space-y-5 border-l pl-6" style="border-color: var(--hunt-border);">
    <li>
      <p class="text-sm font-semibold" style="color: var(--hunt-accent);">v4.2.0</p>
      <p class="mt-1 text-sm" style="color: var(--hunt-muted);">
        Migrated the dashboard to the new design system. (Auth module rewrite: still not this
        one.)
      </p>
    </li>
    <li>
      <p class="text-sm font-semibold" style="color: var(--hunt-accent);">v4.1.3</p>
      <p class="mt-1 text-sm" style="color: var(--hunt-muted);">
        Fixed a timezone bug affecting exactly one customer. They were very persistent about it.
      </p>
    </li>
    <li>
      <p class="text-sm font-semibold" style="color: var(--hunt-accent);">v4.1.0</p>
      <p class="mt-1 text-sm" style="color: var(--hunt-muted);">
        New reporting engine. Please stop exporting to CSV and pasting into a spreadsheet — we
        built you charts.
      </p>
    </li>
    <li>
      <p class="text-sm font-semibold" style="color: var(--hunt-accent);">v3.9.2</p>
      <p class="mt-1 text-sm" style="color: var(--hunt-muted);">
        Security patch. See the vendor credit panel above for context on why this took a while.
      </p>
    </li>
    <li>
      <p class="text-sm font-semibold" style="color: var(--hunt-accent);">v2.3.1-legacy</p>
      <p class="mt-1 text-sm" style="color: var(--hunt-muted);">
        Login module handoff from the original contractor — incomplete. Ticket still open.
      </p>
    </li>
  </ul>
</section>

<footer class="border-t py-10" style="border-color: var(--hunt-border); background: var(--hunt-panel);">
  <div class="mx-auto max-w-6xl px-6 text-center text-xs" style="color: var(--hunt-muted);">
    <p>Ironclad CRM — internal partner tools. v2.3.1-legacy</p>
    <p class="mt-2">&copy; 2026 Ironclad CRM. All rights reserved, probably.</p>
  </div>
</footer>

<style>
  .legacy-shell :global(.rounded-lg),
  .legacy-shell :global(.rounded-md) {
    border-radius: 2px;
  }
  .legacy-shell :global(button) {
    border: 2px outset var(--hunt-accent);
  }
  .legacy-shell :global(button:active) {
    border-style: inset;
  }
  .legacy-shell :global(input) {
    border-width: 1px;
    border-style: inset;
  }
</style>
