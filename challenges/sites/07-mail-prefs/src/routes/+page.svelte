<script>
  import { HuntFlagForm } from "@techhunt/ui";
  import { PUBLIC_HUB_ORIGIN } from "$env/static/public";

  const heroWave = [
    38, 62, 28, 74, 52, 88, 40, 66, 30, 58, 82, 46, 24, 70, 92, 36, 60, 28, 50,
    78, 42, 64, 32, 56, 86, 48, 22, 72, 40, 62, 34, 58, 90, 44, 26, 68, 54, 80,
    30, 60,
  ];

  const episodes = [
    {
      n: 41,
      title: "Why we stopped doing sponsor reads",
      duration: "38:12",
      plays: "1.2k",
      bars: [30, 55, 40, 70, 45, 85, 35, 60, 50, 75, 40, 65],
    },
    {
      n: 40,
      title: "Our listener mailbag, part 3",
      duration: "45:03",
      plays: "1.4k",
      bars: [45, 70, 30, 60, 85, 40, 55, 75, 35, 65, 50, 80],
    },
    {
      n: 39,
      title: "A live show recap (finally editing it)",
      duration: "51:47",
      plays: "980",
      bars: [60, 35, 75, 45, 65, 30, 80, 50, 40, 70, 55, 35],
    },
  ];

  let prefs = $state([
    {
      label: "New episode drops",
      desc: "Every other Tuesday, straight to your inbox.",
      on: true,
    },
    {
      label: "Behind-the-scenes notes",
      desc: "Half-finished thoughts we cut from the episode.",
      on: true,
    },
    {
      label: "Live show announcements",
      desc: "Rare, but we'll tell you before we tell social media.",
      on: false,
    },
    {
      label: "Weekly listener mailbag call",
      desc: "We read your emails out loud. Sometimes kindly.",
      on: false,
    },
  ]);

  function toggle(i) {
    prefs[i].on = !prefs[i].on;
  }
</script>

<svelte:head>
  <title>Wavelength — subscriber preferences</title>
</svelte:head>

<div class="paper-grain min-h-screen pb-16">
  <header class="border-b-2 px-6 pt-10 pb-8" style="border-color: var(--hunt-border);">
    <div class="mx-auto max-w-2xl">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2">
          <span class="relative flex h-2.5 w-2.5">
            <span
              class="on-air-dot inline-flex h-2.5 w-2.5 rounded-full"
              style="background: var(--hunt-danger);"
            ></span>
          </span>
          <span
            class="text-[11px] font-bold uppercase tracking-[0.3em]"
            style="color: var(--hunt-danger);"
          >
            On air
          </span>
        </div>
        <span
          class="font-mono text-[10px] uppercase tracking-widest"
          style="color: var(--hunt-muted);"
        >
          est. two guys, one mic
        </span>
      </div>

      <div class="mt-5 flex items-end gap-3">
        <svg
          viewBox="0 0 24 24"
          class="h-9 w-9 shrink-0"
          fill="none"
          stroke="currentColor"
          style="color: var(--hunt-accent);"
        >
          <rect x="9" y="2" width="6" height="12" rx="3" stroke-width="1.6" />
          <path d="M5 11a7 7 0 0 0 14 0" stroke-width="1.6" stroke-linecap="round" />
          <path d="M12 18v4M9 22h6" stroke-width="1.6" stroke-linecap="round" />
        </svg>
        <h1 class="font-display text-5xl leading-none font-black" style="color: var(--hunt-fg);">
          Wavelength
        </h1>
      </div>
      <p class="mt-2 max-w-md text-sm" style="color: var(--hunt-muted);">
        A podcast about nothing in particular. New episode every other Tuesday, whether it's
        ready or not.
      </p>

      <div class="mt-7 flex h-14 items-end gap-[3px]" aria-hidden="true">
        {#each heroWave as h, i}
          <span
            class="wave-bar w-[4px] rounded-full"
            style="height: {h}%; background: var(--hunt-amber); animation-delay: {i * 0.05}s;"
          ></span>
        {/each}
      </div>
    </div>
  </header>

  <main class="mx-auto max-w-2xl px-6 py-10">
    <!-- Episode dashboard -->
    <section class="rounded-xl border-2 p-5 shadow-sm" style="background: var(--hunt-panel); border-color: var(--hunt-border);">
      <div class="flex items-center justify-between">
        <h2 class="text-xs font-bold uppercase tracking-widest" style="color: var(--hunt-success);">
          Recent episodes
        </h2>
        <span class="font-mono text-[10px]" style="color: var(--hunt-muted);">41 published</span>
      </div>

      <ul class="mt-3 flex flex-col">
        {#each episodes as ep, i}
          <li
            class="flex items-center gap-3 py-3 {i < episodes.length - 1 ? 'border-b' : ''}"
            style="border-color: var(--hunt-border);"
          >
            <span
              class="w-9 shrink-0 font-display text-lg font-bold"
              style="color: var(--hunt-accent);"
            >
              #{ep.n}
            </span>

            <div class="flex h-6 shrink-0 items-end gap-[2px]" aria-hidden="true">
              {#each ep.bars as h}
                <span
                  class="w-[3px] rounded-full"
                  style="height: {h}%; background: var(--hunt-border);"
                ></span>
              {/each}
            </div>

            <div class="min-w-0 flex-1">
              <p class="truncate text-sm font-bold">{ep.title}</p>
              <p class="font-mono text-[11px]" style="color: var(--hunt-muted);">
                {ep.duration} · {ep.plays} plays
              </p>
            </div>

            <span
              class="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide"
              style="background: var(--hunt-input-bg); color: var(--hunt-success);"
            >
              Published
            </span>
          </li>
        {/each}
      </ul>
    </section>

    <!-- Subscription preferences -->
    <section class="mt-5 rounded-xl border-2 p-5 shadow-sm" style="background: var(--hunt-panel); border-color: var(--hunt-border);">
      <h2 class="text-xs font-bold uppercase tracking-widest" style="color: var(--hunt-success);">
        Subscription preferences
      </h2>
      <p class="mt-1 text-xs" style="color: var(--hunt-muted);">
        Tell us what's worth interrupting your inbox for.
      </p>

      <ul class="mt-4 flex flex-col divide-y" style="border-color: var(--hunt-border);">
        {#each prefs as pref, i}
          <li class="flex items-center justify-between gap-4 py-3" style="border-color: var(--hunt-border);">
            <div class="min-w-0">
              <p class="text-sm font-bold">{pref.label}</p>
              <p class="mt-0.5 text-xs" style="color: var(--hunt-muted);">{pref.desc}</p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={pref.on}
              aria-label={pref.label}
              onclick={() => toggle(i)}
              class="relative h-6 w-11 shrink-0 rounded-full transition-colors"
              style="background: {pref.on ? 'var(--hunt-accent)' : 'var(--hunt-border)'};"
            >
              <span
                class="absolute top-0.5 h-5 w-5 rounded-full shadow transition-all"
                style="background: var(--hunt-panel); left: {pref.on ? '1.375rem' : '0.125rem'};"
              ></span>
            </button>
          </li>
        {/each}
      </ul>

      <p class="mt-4 font-mono text-[10px]" style="color: var(--hunt-muted);">
        changes here are cosmetic on this page — the real unsubscribe flow lives on the actual
        prefs backend, linked below.
      </p>
    </section>

    <!-- Dev notes / OSINT clue -->
    <section class="mt-5 rounded-xl border-2 border-dashed p-5" style="border-color: var(--hunt-border); background: var(--hunt-tape);">
      <h2 class="font-mono text-xs font-bold uppercase tracking-widest" style="color: var(--hunt-muted);">
        // dev notes
      </h2>
      <p class="mt-2 text-sm" style="color: var(--hunt-fg);">
        We rebuilt the preferences page ourselves last year instead of paying for a mailing list
        SaaS — turns out that's a whole thing to get right. Source's on GitHub under our show's
        handle if any listeners want to see how badly we reinvented that particular wheel.
      </p>
    </section>

    <section class="mt-5">
      <HuntFlagForm slug="mail-prefs" hubOrigin={PUBLIC_HUB_ORIGIN} />
    </section>
  </main>

  <footer class="px-6 text-center font-mono text-xs" style="color: var(--hunt-muted);">
    Wavelength — hosted somewhere, edited badly, still going.
  </footer>
</div>
