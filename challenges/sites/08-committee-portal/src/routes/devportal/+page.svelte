<script>
  import { HuntFlagForm } from "@techhunt/ui";
  import { PUBLIC_HUB_ORIGIN } from "$env/static/public";
  import CommitteeHeader from "$lib/CommitteeHeader.svelte";

  const changelog = [
    {
      date: "2026-08-30",
      author: "j.oyelaran",
      text:
        "Reminder to self (again): the emergency onboarding token is still sitting in the client " +
        "bundle's config object, not an env var. Moving it is on the list. The list is long.",
    },
    {
      date: "2026-06-11",
      author: "r.stavros",
      text:
        "Added budget column to the org chart export. Treasurers stopped emailing me spreadsheets " +
        "for it, so calling that a win.",
    },
    {
      date: "2026-04-02",
      author: "j.oyelaran",
      text:
        "Public sign-up form is gone for good. We had three joke accounts and one actual spam bot " +
        "register in the same week — not doing that again. Manual onboarding only.",
    },
    {
      date: "2026-02-14",
      author: "r.stavros",
      text:
        "Finished the SvelteKit rewrite. Killed the old jQuery admin panel — nobody will miss it. " +
        "Kept the emergency onboarding route for when nobody with portal access is reachable.",
    },
    {
      date: "2025-11-30",
      author: "j.oyelaran",
      text:
        "Migrated off the shared spreadsheet for good. Passwords are still plaintext in state for " +
        "now — flagged for a follow-up ticket that hasn't been picked up yet.",
    },
  ];
</script>

<svelte:head>
  <title>Ridgeline Valley Tech Committee — Dev Notes</title>
</svelte:head>

<CommitteeHeader chip="Dev Notes" subtitle="internal build log — committee dev team" active="devportal" />

<main class="mx-auto max-w-xl px-6 py-10">
  <h2 class="text-xl font-bold">Onboarding a new committee member?</h2>
  <p class="mt-1 text-sm" style="color: var(--hunt-muted);">
    Public sign-up is disabled — we only onboard members through the portal itself once the
    current committee approves them.
  </p>

  <section class="mt-6 rounded-md border p-5" style="background: var(--hunt-panel); border-color: var(--hunt-border);">
    <h2 class="text-xs font-bold uppercase tracking-widest" style="color: var(--hunt-accent); font-family: var(--mono-c);">
      Build log
    </h2>
    <ol class="mt-3 flex flex-col gap-4">
      {#each changelog as entry}
        <li class="border-l-2 pl-3" style="border-color: var(--hunt-border);">
          <p class="text-[11px] uppercase tracking-widest" style="color: var(--hunt-muted); font-family: var(--mono-c);">
            {entry.date} — {entry.author}
          </p>
          <p class="mt-1 text-sm leading-relaxed">{entry.text}</p>
        </li>
      {/each}
    </ol>
  </section>

  <section class="mt-6 rounded-md border p-5" style="background: var(--hunt-panel); border-color: var(--hunt-border);">
    <h2 class="text-xs font-bold uppercase tracking-widest" style="color: var(--hunt-accent); font-family: var(--mono-c);">
      For the committee's own dev team
    </h2>
    <p class="mt-2 text-sm leading-relaxed">
      There's a self-service onboarding route in the portal's client bundle
      (<code>/assets/app.bundle.js</code>) for emergencies when nobody with access is around to
      approve someone manually. Gated behind a token — check the bundle's config object if you've
      forgotten it again.
    </p>
  </section>

  <section class="mt-6">
    <HuntFlagForm slug="committee-devportal" hubOrigin={PUBLIC_HUB_ORIGIN} />
  </section>
</main>

<footer class="pb-10 text-center text-xs" style="color: var(--hunt-muted);">
  Ridgeline Valley Tech Committee — est. 2011
</footer>
