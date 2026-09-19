<script>
  import { HuntFlagForm } from "@techhunt/ui";
  import { PUBLIC_HUB_ORIGIN } from "$env/static/public";

  let host = $state("");
  let out = $state("(no output yet)");
  let seq = $state(0);
  let clock = $state("--:--:--");

  // Cosmetic UTC readout in the header — client-only so SSR/hydration
  // never disagree about the current time.
  $effect(() => {
    const tick = () => {
      clock = new Date().toISOString().slice(11, 19);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  });

  async function ping() {
    seq += 1;
    out = "pinging...";
    const res = await fetch("/api/ping", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ host }),
    });
    out = await res.text();
  }

  // Decorative-only — a fabricated recent-activity feed to sell the
  // "ops console" this tool lives inside of. None of this is live data.
  const recentLogs = [
    { time: "09:42:11", host: "core-sw-04.int", status: "OK", ms: "11ms" },
    { time: "09:41:58", host: "edge-gw-01.int", status: "OK", ms: "8ms" },
    { time: "09:41:40", host: "dns-primary.int", status: "OK", ms: "3ms" },
    { time: "09:40:59", host: "auth-svc.int", status: "WARN", ms: "412ms" },
    { time: "09:40:12", host: "cache-01.int", status: "OK", ms: "5ms" },
    { time: "09:39:47", host: "vpn-relay.int", status: "TIMEOUT", ms: "—" },
  ];

  const fleet = [
    { name: "edge-gw-01", uptime: "99.98%", state: "online" },
    { name: "core-sw-04", uptime: "99.95%", state: "online" },
    { name: "dns-primary", uptime: "99.99%", state: "online" },
    { name: "auth-svc", uptime: "98.71%", state: "degraded" },
    { name: "cache-01", uptime: "99.99%", state: "online" },
    { name: "vpn-relay", uptime: "94.02%", state: "degraded" },
    { name: "legacy-relay", uptime: "—", state: "offline" },
  ];

  function logColor(status) {
    if (status === "OK") return "var(--hunt-success)";
    if (status === "WARN") return "var(--hunt-warn)";
    return "var(--hunt-danger)";
  }

  function stateColor(state) {
    if (state === "online") return "var(--hunt-success)";
    if (state === "degraded") return "var(--hunt-warn)";
    return "var(--hunt-danger)";
  }
</script>

<svelte:head>
  <title>netdiag :: ops console</title>
</svelte:head>

<header class="border-b" style="border-color: var(--hunt-border); background: rgba(11, 14, 20, 0.55);">
  <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-4">
    <div>
      <p class="text-[10px] font-bold uppercase tracking-[0.3em]" style="color: var(--hunt-muted);">
        Internal tooling
      </p>
      <h1 class="text-lg font-bold" style="color: var(--hunt-accent);">
        NETDIAG <span class="font-normal" style="color: var(--hunt-muted);">/ ops console</span>
      </h1>
    </div>
    <div class="flex items-center gap-4 text-xs" style="color: var(--hunt-muted);">
      <span class="inline-flex items-center gap-2">
        <span class="status-dot" style="background: var(--hunt-success);"></span>
        console online
      </span>
      <span class="tabular-nums">{clock} UTC</span>
    </div>
  </div>
</header>

<main class="mx-auto max-w-6xl px-6 py-8">
  <div class="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
    <div class="flex flex-col gap-6">
      <!-- The one real interactive feature on this page. -->
      <section class="crt rounded-lg border-2 p-5" style="border-color: var(--hunt-border); background: var(--hunt-panel);">
        <div class="relative z-10 mb-3 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="h-2.5 w-2.5 rounded-full" style="background: var(--hunt-danger);"></span>
            <span class="h-2.5 w-2.5 rounded-full" style="background: var(--hunt-warn);"></span>
            <span class="h-2.5 w-2.5 rounded-full" style="background: var(--hunt-success);"></span>
            <span class="ml-2 text-xs font-bold uppercase tracking-widest" style="color: var(--hunt-muted);">
              active probe
            </span>
          </div>
          <span class="text-[10px]" style="color: var(--hunt-muted);">seq {String(seq).padStart(5, "0")}</span>
        </div>

        <p class="relative z-10 text-sm" style="color: var(--hunt-muted);">
          Enter a host and we'll run a live probe from our infra — no local terminal needed.
        </p>

        <div class="relative z-10 mt-4 flex flex-col gap-2 sm:flex-row">
          <div
            class="flex flex-1 items-center gap-2 rounded-md border p-3 text-sm"
            style="background: var(--hunt-input-bg); border-color: var(--hunt-border);"
          >
            <span style="color: var(--hunt-accent);">$</span>
            <span class="whitespace-nowrap" style="color: var(--hunt-muted);">ping -c 1 -W 1</span>
            <input
              bind:value={host}
              placeholder="example.com"
              class="w-full bg-transparent outline-none"
              style="color: var(--hunt-fg);"
            />
          </div>
          <button
            onclick={ping}
            class="rounded-md px-5 py-2 text-sm font-bold uppercase tracking-wide"
            style="background: var(--hunt-accent); color: var(--hunt-accent-fg);"
          >
            Run
          </button>
        </div>

        <pre
          class="relative z-10 mt-3 min-h-24 overflow-x-auto whitespace-pre-wrap rounded-md border p-3 text-sm"
          style="background: #05070c; border-color: var(--hunt-border);"
        >{out}<span class="term-cursor"></span></pre>
      </section>

      <!-- Decorative activity feed. -->
      <section class="rounded-lg border-2 p-5" style="border-color: var(--hunt-border); background: var(--hunt-panel);">
        <h2 class="mb-3 text-xs font-bold uppercase tracking-widest" style="color: var(--hunt-muted);">
          Recent diagnostics
        </h2>
        <div class="flex flex-col text-xs">
          {#each recentLogs as log, i}
            <div
              class="flex items-center justify-between gap-3 py-1.5"
              style="border-bottom: {i < recentLogs.length - 1 ? '1px solid var(--hunt-border)' : 'none'};"
            >
              <span style="color: var(--hunt-muted);">{log.time}</span>
              <span class="flex-1 truncate px-2" style="color: var(--hunt-fg);">{log.host}</span>
              <span class="font-bold" style="color: {logColor(log.status)};">{log.status}</span>
              <span class="w-12 text-right" style="color: var(--hunt-muted);">{log.ms}</span>
            </div>
          {/each}
        </div>
      </section>
    </div>

    <!-- Decorative fleet status sidebar. -->
    <aside class="flex flex-col gap-3">
      <h2 class="text-xs font-bold uppercase tracking-widest" style="color: var(--hunt-muted);">
        Fleet status
      </h2>
      {#each fleet as node}
        <div class="rounded-lg border-2 p-3" style="border-color: var(--hunt-border); background: var(--hunt-panel);">
          <div class="flex items-center justify-between">
            <span class="text-sm" style="color: var(--hunt-fg);">{node.name}</span>
            <span class="status-dot" style="background: {stateColor(node.state)};"></span>
          </div>
          <div class="mt-1 flex items-center justify-between text-[11px]" style="color: var(--hunt-muted);">
            <span class="uppercase tracking-wide">{node.state}</span>
            <span>{node.uptime}</span>
          </div>
        </div>
      {/each}
    </aside>
  </div>

  <section class="mt-6 border-t pt-6" style="border-color: var(--hunt-border);">
    <HuntFlagForm slug="netdiag" hubOrigin={PUBLIC_HUB_ORIGIN} />
  </section>
</main>
