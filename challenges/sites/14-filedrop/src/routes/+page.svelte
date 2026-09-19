<script>
  import { HuntFlagForm } from "@techhunt/ui";
  import { PUBLIC_HUB_ORIGIN } from "$env/static/public";

  const MOTTO = "move bytes, not blame";
  let name = $state("quarterly-report-draft.txt");
  let out = $state("(nothing fetched yet)");
  let fetching = $state(false);

  async function fetchFile() {
    fetching = true;
    try {
      const res = await fetch("/files?name=" + encodeURIComponent(name));
      out = await res.text();
    } finally {
      fetching = false;
    }
  }
</script>

<svelte:head>
  <title>filedrop</title>
</svelte:head>

<main class="relative mx-auto max-w-2xl overflow-hidden px-6 py-16 sm:py-24">
  <div class="fd-glow"></div>

  <section class="relative z-10 flex flex-col items-center text-center">
    <div class="flex items-center gap-3">
      <span class="fd-mark" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 3v12" />
          <path d="m7 10 5 5 5-5" />
          <path d="M5 19h14" />
        </svg>
      </span>
      <h1 class="fd-wordmark text-4xl font-extrabold sm:text-5xl">filedrop</h1>
    </div>

    <p class="fd-tagline mt-4 text-lg sm:text-xl">{MOTTO}</p>

    <p class="mt-3 max-w-md text-sm" style="color: var(--hunt-muted);">
      No accounts, no folders, no fuss — files move in, files move out.
    </p>

    <div class="fd-dropzone mt-10 flex w-full flex-col items-center gap-3 px-8 py-14 sm:py-16">
      <svg class="fd-dropzone-icon" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M8 17a4.5 4.5 0 0 1-1.5-8.74 5.5 5.5 0 0 1 10.78-1.76A4.5 4.5 0 0 1 16.5 17H8Z" />
        <path d="M12 12v8" />
        <path d="m8.5 15 3.5-3.5 3.5 3.5" />
      </svg>
      <p class="text-base font-semibold">Drop files to share instantly</p>
      <p class="text-sm" style="color: var(--hunt-muted);">Links expire fast. Nothing sticks around longer than it has to.</p>
    </div>
  </section>

  <div class="fd-divider relative z-10 mt-14 text-xs font-bold tracking-widest uppercase">
    <span>or use a quick link</span>
  </div>

  <section class="fd-card relative z-10 mt-6 p-6 sm:p-7">
    <h2 class="fd-label text-xs font-bold uppercase">Quick retrieval</h2>
    <p class="mt-1 text-sm" style="color: var(--hunt-muted);">
      Already know the filename? Pull it straight off the drop —
      <code class="rounded px-1 py-0.5 text-xs" style="background: var(--hunt-panel);">GET /files?name=…</code>
    </p>

    <div class="mt-4 flex flex-col gap-2 sm:flex-row">
      <input
        bind:value={name}
        spellcheck="false"
        autocomplete="off"
        aria-label="filename to fetch"
        class="fd-input w-full rounded-lg px-3 py-2.5 font-mono text-sm"
      />
      <button
        onclick={fetchFile}
        disabled={fetching}
        class="fd-button shrink-0 rounded-lg px-5 py-2.5 text-sm font-bold"
      >
        {fetching ? "Fetching…" : "Fetch"}
      </button>
    </div>

    <pre class="fd-output mt-3 overflow-x-auto rounded-lg p-3 text-sm break-all whitespace-pre-wrap">{out}</pre>
  </section>

  <section class="relative z-10 mt-10">
    <HuntFlagForm slug="filedrop" hubOrigin={PUBLIC_HUB_ORIGIN} />
  </section>

  <footer class="relative z-10 mt-12 text-center text-xs" style="color: var(--hunt-muted);">
    filedrop is unencrypted and disposable by design — don't drop anything you'd miss.
  </footer>
</main>
