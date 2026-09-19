<script>
  let target = $state("");
  let out = $state("// Enter a target above and click \"Run Request\" to see the raw response.");
  let pending = $state(false);

  const quickTargets = [
    { label: "Health Check", path: "/internal/health" },
    { label: "Runtime Config", path: "/internal/config" }
  ];

  const recentRequests = [
    { time: "10:14:02", target: "/internal/health", status: 200, actor: "svc-monitor" },
    { time: "10:09:47", target: "/internal/config", status: 200, actor: "d.okafor" },
    { time: "09:58:21", target: "https://status.techcorp-solutions.example", status: 200, actor: "svc-monitor" },
    { time: "09:41:15", target: "/internal/health", status: 200, actor: "svc-monitor" },
    { time: "09:12:33", target: "http://10.0.4.12:8080/healthz", status: 504, actor: "p.chandrasekaran" },
    { time: "08:55:09", target: "/internal/config", status: 200, actor: "svc-monitor" }
  ];

  const sidebarSections = [
    { label: "Dashboard" },
    { label: "URL Tester", active: true },
    { label: "Request Logs" },
    { label: "Service Health" },
    { label: "Access Control" }
  ];

  function statusColor(status) {
    if (status >= 200 && status < 300) return "#3fb950";
    if (status >= 400 && status < 500) return "#d29922";
    return "#f85149";
  }

  function useQuickTarget(path) {
    target = path;
  }

  async function test() {
    if (!target.trim() || pending) return;
    pending = true;
    out = "Running request…";
    try {
      const res = await fetch("/api/test-url", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: target }),
      });
      out = await res.text();
    } catch (e) {
      out = "Error: " + e.message;
    } finally {
      pending = false;
    }
  }
</script>

<svelte:head>
  <title>Ops Console — TechCorp Internal</title>
  <meta name="robots" content="noindex, nofollow" />
</svelte:head>

<div class="flex min-h-screen" style="background: #0f1420; color: #e5e9f0; font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;">
  <aside class="hidden w-60 shrink-0 flex-col border-r p-5 md:flex" style="background: #141a29; border-color: #2a3346;">
    <a href="/" class="flex items-center gap-2.5 text-sm no-underline" style="color: #e5e9f0;">
      <span
        class="flex h-8 w-8 items-center justify-center rounded-md text-xs font-bold text-white"
        style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);"
      >TC</span>
      <span class="font-semibold">Ops Console</span>
    </a>
    <p class="mt-1 text-[11px]" style="color: #5c6479;">techcorp-solutions.example</p>

    <nav class="mt-8 flex flex-col gap-1 text-sm">
      {#each sidebarSections as section (section.label)}
        <div
          class="rounded-md px-3 py-2"
          style={section.active
            ? "background: rgba(102,126,234,0.15); color: #93a3ff; border: 1px solid rgba(102,126,234,0.35);"
            : "color: #6b7385; cursor: default;"}
        >{section.label}</div>
      {/each}
    </nav>

    <div class="mt-auto rounded-md border p-3 text-[11px] leading-relaxed" style="border-color: #2a3346; color: #6b7385;">
      <p><span style="color: #3fb950;">●</span> internal-tools cluster</p>
      <p class="mt-1">Signed in as <span style="color: #a6adc0;">svc-devops</span></p>
    </div>
  </aside>

  <div class="flex-1">
    <header class="flex flex-wrap items-center justify-between gap-3 border-b px-6 py-4" style="border-color: #2a3346; background: #10162359;">
      <div>
        <p class="text-[11px]" style="color: #6b7385;">Internal Tools / URL Tester</p>
        <h1 class="mt-0.5 text-base font-semibold" style="color: #e5e9f0;">Connectivity &amp; URL Tester</h1>
      </div>
      <span
        class="rounded-full border px-3 py-1 text-[11px] font-medium tracking-wide uppercase"
        style="border-color: rgba(210,153,34,0.4); background: rgba(210,153,34,0.1); color: #d29922;"
      >restricted · internal only</span>
    </header>

    <main class="mx-auto max-w-4xl px-6 py-8">
      <section class="rounded-lg border p-6" style="background: #1b2333; border-color: #2a3346;">
        <div class="flex items-center justify-between">
          <h2 class="text-sm font-semibold" style="color: #e5e9f0;">Test outbound connectivity</h2>
          <span class="text-[11px]" style="color: #6b7385;">POST /api/test-url</span>
        </div>
        <p class="mt-1 text-xs leading-relaxed" style="color: #8b93a7;">
          Issues a server-side request to the target you provide and returns the raw response.
          Used by devops to verify reachability of internal services such as
          <code style="color: #a6adc0;">/internal/health</code> and
          <code style="color: #a6adc0;">/internal/config</code> from inside the cluster network.
        </p>

        <div class="mt-4 flex flex-wrap gap-2">
          {#each quickTargets as qt (qt.path)}
            <button
              type="button"
              class="rounded-full border px-3 py-1 text-[11px] transition hover:opacity-80"
              style="border-color: #2a3346; color: #a6adc0; background: #141a29;"
              onclick={() => useQuickTarget(qt.path)}
            >{qt.label} <span style="color: #5c6479;">· {qt.path}</span></button>
          {/each}
        </div>

        <div class="mt-4 flex flex-col gap-2 sm:flex-row">
          <input
            bind:value={target}
            placeholder="/internal/health"
            class="flex-1 rounded-md border px-3 py-2.5 text-sm outline-none"
            style="background: #0f1420; border-color: #2a3346; color: #e5e9f0;"
            onkeydown={(e) => e.key === "Enter" && test()}
          />
          <button
            onclick={test}
            disabled={pending}
            class="rounded-md px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
            style="background: linear-gradient(135deg, #238636, #2ea043);"
          >{pending ? "Running…" : "Run Request"}</button>
        </div>

        <p class="mt-2 text-[11px]" style="color: #5c6479;">Response</p>
        <pre class="mt-1 min-h-28 overflow-x-auto rounded-md border p-3 text-xs whitespace-pre-wrap" style="background: #0f1420; border-color: #2a3346; color: #c9d1d9;">{out}</pre>
      </section>

      <section class="mt-8 rounded-lg border p-6" style="background: #1b2333; border-color: #2a3346;">
        <div class="flex items-center justify-between">
          <h2 class="text-sm font-semibold" style="color: #e5e9f0;">Recent requests</h2>
          <span class="text-[11px]" style="color: #6b7385;">last 6 · this node</span>
        </div>
        <div class="mt-4 overflow-x-auto">
          <table class="w-full min-w-[420px] text-left text-xs">
            <thead>
              <tr style="color: #6b7385;">
                <th class="pb-2 font-medium">Time</th>
                <th class="pb-2 font-medium">Target</th>
                <th class="pb-2 font-medium">Status</th>
                <th class="pb-2 font-medium">Triggered by</th>
              </tr>
            </thead>
            <tbody>
              {#each recentRequests as req (req.time + req.target)}
                <tr class="border-t" style="border-color: #232c40;">
                  <td class="py-2 pr-3" style="color: #6b7385;">{req.time}</td>
                  <td class="py-2 pr-3" style="color: #a6adc0;">{req.target}</td>
                  <td class="py-2 pr-3">
                    <span
                      class="rounded-full px-2 py-0.5 text-[11px] font-semibold"
                      style="background: {statusColor(req.status)}22; color: {statusColor(req.status)};"
                    >{req.status}</span>
                  </td>
                  <td class="py-2 text-[11px]" style="color: #6b7385;">{req.actor}</td>
                </tr>
              {/each}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  </div>
</div>
