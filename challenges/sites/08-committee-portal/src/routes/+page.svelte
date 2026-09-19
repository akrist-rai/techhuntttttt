<script>
  import CommitteeHeader from "$lib/CommitteeHeader.svelte";
</script>

<svelte:head>
  <title>Ridgeline Valley Tech Committee</title>
</svelte:head>

<CommitteeHeader chip="Est. 2011" subtitle="Internal club-management portal — staff &amp; club officers only" active="home" />

<main class="mx-auto max-w-xl px-6 py-10">
  <h2 class="text-xl font-bold">Member Portal</h2>
  <p class="mt-2 text-sm leading-relaxed" style="color: var(--hunt-muted);">
    Ridgeline Valley's club officers, treasurers, and committee chairs run day-to-day business
    through this site — rosters, meeting notes, budget requests, the works. It's grown by
    accretion over three platform migrations, so not everything here is as tidy as we'd like.
    Three tools live under one roof:
  </p>

  <div class="mt-5 flex flex-col gap-3">
    <a href="/portal" class="flex items-center justify-between rounded-md border px-4 py-3" style="border-color: var(--hunt-border); background: var(--hunt-panel);">
      <span>
        <span class="block font-bold uppercase tracking-wide" style="font-family: var(--disp-c);">Member Portal</span>
        <span class="block text-xs" style="color: var(--hunt-muted);">Sign in with your committee email and password.</span>
      </span>
      <span class="chip">/portal</span>
    </a>
    <a href="/devportal" class="flex items-center justify-between rounded-md border px-4 py-3" style="border-color: var(--hunt-border); background: var(--hunt-panel);">
      <span>
        <span class="block font-bold uppercase tracking-wide" style="font-family: var(--disp-c);">Dev Notes</span>
        <span class="block text-xs" style="color: var(--hunt-muted);">Build history and onboarding notes from the committee's dev team.</span>
      </span>
      <span class="chip">/devportal</span>
    </a>
    <a href="/orgchart" class="flex items-center justify-between rounded-md border px-4 py-3" style="border-color: var(--hunt-border); background: var(--hunt-panel);">
      <span>
        <span class="block font-bold uppercase tracking-wide" style="font-family: var(--disp-c);">Org Chart</span>
        <span class="block text-xs" style="color: var(--hunt-muted);">Recognized clubs and who they report to.</span>
      </span>
      <span class="chip">/orgchart</span>
    </a>
  </div>

  <p class="mt-8 text-xs" style="color: var(--hunt-muted);">
    Trouble signing in? Ask your club's committee liaison before filing an IT ticket — the queue's
    long this semester.
  </p>
</main>

<footer class="pb-10 text-center text-xs" style="color: var(--hunt-muted);">
  Ridgeline Valley Tech Committee — est. 2011
</footer>
