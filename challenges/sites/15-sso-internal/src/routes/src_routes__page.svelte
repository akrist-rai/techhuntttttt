<script>
  import { HuntFlagForm } from "@techhunt/ui";
  import { PUBLIC_HUB_ORIGIN } from "$env/static/public";
  import ClassifiedMemo from "$lib/ClassifiedMemo.svelte";

  let { data } = $props();
</script>

<svelte:head>
  <title>Internal SSO</title>
</svelte:head>

<header class="border-b-[3px] px-6 py-4" style="background: var(--hunt-panel); border-color: var(--hunt-accent);">
  <div class="mx-auto flex max-w-xl items-center justify-between gap-4">
    <div class="flex items-center gap-3">
      <span class="idp-mark">IdP</span>
      <div class="leading-tight">
        <p class="text-[10px] font-bold uppercase tracking-[0.35em]" style="color: var(--hunt-muted); font-family: var(--mono-font);">
          Internal Identity Platform
        </p>
        <p class="text-lg font-bold uppercase glow-text" style="font-family: var(--disp-font); letter-spacing: 0.02em; color: var(--hunt-fg);">
          SSO Console<span class="cursor-blink">_</span>
        </p>
      </div>
    </div>
    <div class="restricted-badge">
      <span class="restricted-dot" aria-hidden="true"></span>
      Restricted · not indexed
    </div>
  </div>
</header>

<main class="mx-auto max-w-xl px-6 py-10 pb-16">
  <section class="badge-card">
    <div class="badge-card__header">
      <span class="badge-card__eyebrow">Access Credential</span>
      <span class="status-pill" data-state={!data.raw ? "none" : data.payload?.role === "admin" ? "admin" : "guest"}>
        {#if !data.raw}
          No session
        {:else if data.payload?.role === "admin"}
          Admin
        {:else}
          Guest
        {/if}
      </span>
    </div>
    <div class="badge-card__stripe" aria-hidden="true"></div>

    {#if data.raw}
      <p class="badge-card__line">Cookie present. Role: <b class="role-value">{data.payload?.role ?? "invalid"}</b></p>

      <div class="inspector">
        <p class="inspector__label">Session cookie — raw</p>
        <pre class="inspector__pre">{data.raw}</pre>
      </div>

      {#if data.payload}
        <div class="inspector">
          <p class="inspector__label">Decoded claims</p>
          <dl class="claims">
            {#each Object.entries(data.payload) as [key, value]}
              <div class="claims__row">
                <dt>{key}</dt>
                <dd>{JSON.stringify(value)}</dd>
              </div>
            {/each}
          </dl>
        </div>
      {/if}

      {#if data.payload?.role === "admin"}
        <div class="grant">
          <p class="grant__title">Access granted</p>
          <p class="grant__flag">Flag: flag{"{"}alg_n0ne_1s_n0_alg_at_all{"}"}</p>
        </div>
      {:else}
        <p class="badge-card__muted">Guest access only. Administrative claims required.</p>
      {/if}
    {:else}
      <p class="badge-card__muted">No session cookie issued yet.</p>
      <form method="POST" action="/issue" class="mt-4">
        <button class="issue-btn">Request guest session</button>
      </form>
    {/if}
  </section>

  <section class="mt-6">
    <HuntFlagForm slug="sso-internal" hubOrigin={PUBLIC_HUB_ORIGIN} />
  </section>

  <ClassifiedMemo />
</main>

<style>
  .idp-mark {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 2.25rem;
    height: 2.25rem;
    flex-shrink: 0;
    border-radius: 4px;
    background: var(--hunt-accent);
    color: var(--hunt-accent-fg);
    font-family: var(--disp-font);
    font-size: 0.8rem;
    letter-spacing: 0.02em;
    box-shadow:
      inset 0 0 0 2px rgba(0, 0, 0, 0.25),
      0 0 12px color-mix(in srgb, var(--hunt-accent) 55%, transparent);
  }

  .restricted-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.35rem 0.75rem;
    border: 1px solid var(--hunt-border);
    background: var(--hunt-input-bg);
    font-family: var(--mono-font);
    font-size: 10px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--hunt-muted);
    white-space: nowrap;
  }

  .restricted-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--hunt-accent);
    animation: pulse-dot 2.2s infinite;
  }

  @keyframes pulse-dot {
    0% { box-shadow: 0 0 0 0 rgba(200, 35, 42, 0.55); }
    70% { box-shadow: 0 0 0 6px rgba(200, 35, 42, 0); }
    100% { box-shadow: 0 0 0 0 rgba(200, 35, 42, 0); }
  }

  @media (prefers-reduced-motion: reduce) {
    .restricted-dot { animation: none; }
  }

  .badge-card {
    position: relative;
    border-radius: 10px;
    padding: 1.25rem 1.4rem 1.5rem;
    background: var(--hunt-panel);
    border: 1px solid var(--hunt-border);
    box-shadow: 0 20px 40px -28px rgba(0, 0, 0, 0.8);
  }

  .badge-card::before,
  .badge-card::after {
    font-family: var(--mono-font);
    font-size: 13px;
    line-height: 1;
    color: var(--hunt-accent);
    opacity: 0.85;
    pointer-events: none;
  }

  .badge-card::before {
    content: '┌';
    position: absolute;
    top: -1px;
    left: -1px;
  }

  .badge-card::after {
    content: '┘';
    position: absolute;
    bottom: -1px;
    right: -1px;
  }

  .badge-card__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
  }

  .badge-card__eyebrow {
    font-family: var(--mono-font);
    font-size: 10px;
    letter-spacing: 0.28em;
    text-transform: uppercase;
    color: var(--hunt-muted);
  }

  .status-pill {
    font-family: var(--mono-font);
    font-size: 10px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    padding: 0.25rem 0.6rem;
    border-radius: 999px;
    border: 1px solid var(--hunt-border);
    color: var(--hunt-muted);
  }

  .status-pill[data-state="admin"] {
    color: var(--hunt-success);
    border-color: var(--hunt-success);
  }

  .status-pill[data-state="guest"] {
    color: var(--hunt-accent);
    border-color: var(--hunt-accent);
  }

  .badge-card__stripe {
    height: 8px;
    margin: 0.85rem -1.4rem 1rem;
    background: repeating-linear-gradient(90deg, var(--hunt-border) 0 3px, transparent 3px 6px);
    opacity: 0.6;
  }

  .badge-card__line {
    font-size: 0.875rem;
    color: var(--hunt-fg);
  }

  .role-value {
    color: var(--hunt-accent);
    font-family: var(--mono-font);
  }

  .badge-card__muted {
    margin-top: 0.5rem;
    font-size: 0.875rem;
    color: var(--hunt-muted);
  }

  .inspector {
    margin-top: 0.9rem;
    border: 1px solid var(--hunt-border);
    border-radius: 6px;
    background: var(--hunt-input-bg);
    overflow: hidden;
  }

  .inspector__label {
    margin: 0;
    padding: 0.4rem 0.75rem;
    font-family: var(--mono-font);
    font-size: 9px;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--hunt-muted);
    border-bottom: 1px solid var(--hunt-border);
  }

  .inspector__pre {
    margin: 0;
    padding: 0.75rem;
    font-family: var(--mono-font);
    font-size: 11px;
    line-height: 1.6;
    color: var(--hunt-fg);
    overflow-x: auto;
    white-space: pre-wrap;
    word-break: break-all;
  }

  .claims {
    margin: 0;
    padding: 0.5rem 0.75rem 0.75rem;
  }

  .claims__row {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.25rem 0;
    font-family: var(--mono-font);
    font-size: 11px;
    border-bottom: 1px dashed var(--hunt-border);
  }

  .claims__row:last-child {
    border-bottom: none;
  }

  .claims__row dt {
    color: var(--hunt-muted);
  }

  .claims__row dd {
    margin: 0;
    color: var(--hunt-fg);
    text-align: right;
    word-break: break-all;
  }

  .grant {
    margin-top: 1rem;
    padding: 0.9rem 1rem;
    border: 1px solid var(--hunt-success);
    border-radius: 6px;
    background: color-mix(in srgb, var(--hunt-success) 12%, var(--hunt-input-bg));
  }

  .grant__title {
    margin: 0 0 0.35rem;
    font-family: var(--mono-font);
    font-size: 10px;
    letter-spacing: 0.24em;
    text-transform: uppercase;
    color: var(--hunt-success);
  }

  .grant__flag {
    margin: 0;
    font-family: var(--mono-font);
    font-size: 0.85rem;
    font-weight: 700;
    color: var(--hunt-fg);
    word-break: break-all;
  }

  .issue-btn {
    font-family: var(--mono-font);
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    padding: 0.6rem 1.1rem;
    border-radius: 6px;
    border: none;
    background: var(--hunt-accent);
    color: var(--hunt-accent-fg);
    cursor: pointer;
    transition: filter 0.15s ease;
  }

  .issue-btn:hover {
    filter: brightness(1.12);
  }
</style>
