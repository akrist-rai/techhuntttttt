<script>
  import { HuntFlagForm } from "@techhunt/ui";
  import { PUBLIC_HUB_ORIGIN } from "$env/static/public";
  import CommitteeHeader from "$lib/CommitteeHeader.svelte";

  // Visual-only sign-in form — the real auth surface for this challenge
  // is POST /api/login itself (see the note below the form), not this
  // widget. This just needed to look like an actual internal tool
  // rather than a bare form + flag box.
  let email = $state("");
  let password = $state("");
  let remember = $state(true);
  let pending = $state(false);
  let note = $state(/** @type {string | null} */ (null));

  function trySignIn(e) {
    e.preventDefault();
    pending = true;
    note = null;
    setTimeout(() => {
      pending = false;
      note =
        "Session service is still catching up after the migration — if this spins, you already have what you need to hit the API directly.";
    }, 550);
  }

  const incidents = [
    { date: "2026-09-02", text: "Password reset emails delayed ~40 min (mail relay backlog).", tone: "warn" },
    { date: "2026-07-19", text: "Spreadsheet-to-portal migration completed for all 8 clubs.", tone: "ok" },
    { date: "2026-06-04", text: "Brief outage during backend redeploy — no data lost.", tone: "warn" },
    { date: "2026-03-11", text: "Old shared-login spreadsheet retired. Individual accounts only from now on.", tone: "ok" },
  ];
</script>

<svelte:head>
  <title>Ridgeline Valley Tech Committee</title>
</svelte:head>

<CommitteeHeader chip="Member Portal" subtitle="portal.ridgeline.committee" active="portal" />

<main class="mx-auto max-w-xl px-6 py-10">
  <h2 class="text-xl font-bold">Sign in to the member portal</h2>
  <p class="mt-1 text-sm" style="color: var(--hunt-muted);">
    Manage your club's roster, meeting notes, and budget requests.
  </p>

  <section class="mt-6 rounded-md border p-5" style="background: var(--hunt-panel); border-color: var(--hunt-border);">
    <h2 class="text-xs font-bold uppercase tracking-widest" style="color: var(--hunt-accent); font-family: var(--mono-c);">
      Sign in
    </h2>

    <form onsubmit={trySignIn} class="mt-4 flex flex-col gap-3">
      <label class="flex flex-col gap-1 text-xs uppercase tracking-widest" style="color: var(--hunt-muted); font-family: var(--mono-c);">
        Committee email
        <input
          type="email"
          bind:value={email}
          placeholder="you@ridgeline.committee"
          autocomplete="username"
          class="w-full rounded-md border px-3 py-2 text-sm normal-case tracking-normal outline-none"
          style="border-color: var(--hunt-border); background: var(--hunt-input-bg); color: var(--hunt-fg); font-family: var(--body-c);"
        />
      </label>
      <label class="flex flex-col gap-1 text-xs uppercase tracking-widest" style="color: var(--hunt-muted); font-family: var(--mono-c);">
        Password
        <input
          type="password"
          bind:value={password}
          placeholder="••••••••••"
          autocomplete="current-password"
          class="w-full rounded-md border px-3 py-2 text-sm normal-case tracking-normal outline-none"
          style="border-color: var(--hunt-border); background: var(--hunt-input-bg); color: var(--hunt-fg); font-family: var(--body-c);"
        />
      </label>
      <label class="flex items-center gap-2 text-xs" style="color: var(--hunt-muted);">
        <input type="checkbox" bind:checked={remember} />
        Remember this device for 30 days
      </label>
      <button type="submit" class="btn btn-acc mt-1 w-full text-center" disabled={pending}>
        {pending ? "Checking…" : "Sign in"}
      </button>
      {#if note}
        <p class="text-xs leading-relaxed" style="color: var(--hunt-muted);">{note}</p>
      {/if}
    </form>

    <p class="mt-5 text-sm leading-relaxed">
      <code>POST /api/login</code> with your committee email and password. This portal replaced
      our old spreadsheet last year — migration was rushed, some legacy scaffolding from the old
      backup process is still reachable if you know where to look.
    </p>
  </section>

  <section class="mt-6 rounded-md border p-5" style="background: var(--hunt-panel); border-color: var(--hunt-border);">
    <h2 class="text-xs font-bold uppercase tracking-widest" style="color: var(--hunt-accent); font-family: var(--mono-c);">
      System status
    </h2>
    <div class="mt-3 flex flex-wrap gap-2">
      <span class="chip chip--accent">● Login API — operational</span>
      <span class="chip">Last backup export — unscheduled</span>
    </div>

    <h3 class="mt-4 text-[11px] font-bold uppercase tracking-widest" style="color: var(--hunt-muted); font-family: var(--mono-c);">
      Recent incidents
    </h3>
    <ul class="mt-2 flex flex-col gap-2">
      {#each incidents as item}
        <li class="flex items-start gap-2 text-xs leading-relaxed" style="color: var(--hunt-muted);">
          <span
            class="mt-1 inline-block h-1.5 w-1.5 shrink-0 rounded-full"
            style="background: {item.tone === 'ok' ? 'var(--hunt-accent)' : 'var(--hunt-danger)'};"
          ></span>
          <span>
            <span style="font-family: var(--mono-c); color: var(--hunt-fg);">{item.date}</span>
            — {item.text}
          </span>
        </li>
      {/each}
    </ul>
  </section>

  <section class="mt-6">
    <HuntFlagForm slug="committee-portal" hubOrigin={PUBLIC_HUB_ORIGIN} />
  </section>
</main>

<footer class="pb-10 text-center text-xs" style="color: var(--hunt-muted);">
  Ridgeline Valley Tech Committee — est. 2011
</footer>
