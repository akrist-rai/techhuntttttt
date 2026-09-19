<script>
  // Shared flag-submission widget for every TechHunt 2026 challenge site.
  // Each site keeps its own theme (colors/fonts/layout) via Tailwind +
  // its own CSS custom properties — this component only owns behavior:
  // read the `t` token from the URL, POST to the shared hub, show
  // whatever it says, and surface the next site's link on success. See
  // challenges/DEPLOYMENT.md for the full integration contract.
  let { slug, hubOrigin } = $props();

  let flag = $state("");
  let status = $state(/** @type {{ text: string, ok: boolean } | null} */ (null));
  let unlocked = $state(/** @type {{ title: string, entry_url: string } | null} */ (null));
  let pending = $state(false);

  const token = typeof window !== "undefined"
    ? new URLSearchParams(window.location.search).get("t")
    : null;

  async function submit() {
    status = null;
    unlocked = null;
    const value = flag.trim();
    if (!value) {
      status = { text: "Enter a flag first.", ok: false };
      return;
    }
    pending = true;
    try {
      const res = await fetch(`${hubOrigin}/api/challenges/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ slug, flag: value }),
      });
      const data = await res.json();
      if (data.error) {
        status = { text: data.message, ok: false };
      } else {
        status = { text: "Correct.", ok: true };
        if (data.unlocked?.entry_url) {
          unlocked = { title: data.unlocked.title, entry_url: data.unlocked.entry_url };
        }
      }
    } catch {
      status = { text: "Couldn't reach the hunt backend. Try again.", ok: false };
    } finally {
      pending = false;
    }
  }
</script>

<div class="rounded-lg border-2 p-5" style="border-color: var(--hunt-border); background: var(--hunt-panel);">
  <h3 class="mb-3 font-mono text-xs font-bold uppercase tracking-widest" style="color: var(--hunt-muted);">
    Submit
  </h3>

  {#if !token}
    <p class="text-sm" style="color: var(--hunt-danger);">
      No access token in the URL — reach this page via the hunt hub.
    </p>
  {:else}
    <div class="flex flex-col gap-2">
      <input
        type="text"
        bind:value={flag}
        placeholder={"flag{...}"}
        disabled={pending}
        class="w-full rounded-md border-2 px-3 py-2 font-mono text-sm outline-none disabled:opacity-60"
        style="border-color: var(--hunt-border); background: var(--hunt-input-bg); color: var(--hunt-fg);"
        onkeydown={(e) => e.key === "Enter" && submit()}
      />
      <button
        onclick={submit}
        disabled={pending}
        class="rounded-md px-4 py-2 font-mono text-sm font-bold uppercase tracking-wide disabled:opacity-60"
        style="background: var(--hunt-accent); color: var(--hunt-accent-fg);"
      >
        {pending ? "Checking…" : "Submit"}
      </button>
      {#if status}
        <p class="text-sm" style="color: {status.ok ? 'var(--hunt-success)' : 'var(--hunt-danger)'};">
          {status.text}
        </p>
      {/if}
    </div>
  {/if}

  {#if unlocked}
    <div class="mt-4 rounded-md border-2 p-3" style="border-color: var(--hunt-accent); background: var(--hunt-input-bg);">
      <p class="font-mono text-[10px] font-bold uppercase tracking-widest" style="color: var(--hunt-accent);">
        Unlocked
      </p>
      <a href={unlocked.entry_url} class="mt-1 block truncate font-mono text-xs underline" style="color: var(--hunt-accent);">
        {unlocked.title}
      </a>
    </div>
  {/if}
</div>
