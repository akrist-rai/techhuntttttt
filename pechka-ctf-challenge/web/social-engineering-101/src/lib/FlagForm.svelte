<script>
  // Talks to a real rCTF instance:
  //   POST {apiBase}/api/v1/challs/{challId}/submit
  //   headers: Authorization: Bearer <team token>
  //   body:    { "flag": "flag{...}" }
  //   reply:   { "kind": "goodFlag" | "badFlag" | ..., "message": "..." }
  //
  // rCTF issues the team token after login; players paste theirs in here once
  // and it's kept in localStorage so they don't have to re-enter it.

  export let challId = '';
  export let apiBase = '';

  let flag = '';
  let token = localStorage.getItem('rctf_token') ?? '';
  let submitting = false;
  let showConfig = false;

  /** @type {'idle' | 'good' | 'bad' | 'error'} */
  let status = 'idle';
  let message = '';

  function saveToken() {
    localStorage.setItem('rctf_token', token);
  }

  async function submitFlag() {
    if (!flag.trim() || submitting) return;
    if (!challId || !apiBase) {
      status = 'error';
      message = 'set the challenge id and API base before submitting.';
      showConfig = true;
      return;
    }

    submitting = true;
    status = 'idle';
    message = '';

    try {
      const res = await fetch(`${apiBase.replace(/\/$/, '')}/api/v1/challs/${challId}/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify({ flag: flag.trim() })
      });

      const data = await res.json();

      if (res.ok && data.kind === 'goodFlag') {
        status = 'good';
        message = data.message ?? 'correct.';
      } else {
        status = 'bad';
        message = data.message ?? `submission rejected (${data.kind ?? res.status}).`;
      }
    } catch (err) {
      status = 'error';
      message = `couldn't reach ${apiBase} — ${err.message}`;
    } finally {
      submitting = false;
    }
  }
</script>

<div class="term">
  <div class="term-head">
    <span class="term-title">submit</span>
    <button
      class="term-toggle"
      type="button"
      on:click={() => (showConfig = !showConfig)}
      aria-expanded={showConfig}
    >
      {showConfig ? 'hide config' : 'set endpoint'}
    </button>
  </div>

  {#if showConfig}
    <div class="config">
      <label>
        <span>api base</span>
        <input type="text" placeholder="https://ctf.example.com" bind:value={apiBase} />
      </label>
      <label>
        <span>chall id</span>
        <input type="text" placeholder="a1b2c3…" bind:value={challId} />
      </label>
      <label>
        <span>team token</span>
        <input
          type="password"
          placeholder="pasted from your rCTF profile"
          bind:value={token}
          on:blur={saveToken}
        />
      </label>
    </div>
  {/if}

  <form class="prompt" on:submit|preventDefault={submitFlag}>
    <span class="chevron">$</span>
    <input
      class="flag-input"
      type="text"
      placeholder={'flag{...}'}
      autocomplete="off"
      spellcheck="false"
      bind:value={flag}
      disabled={submitting}
    />
    <button class="run" type="submit" disabled={submitting || !flag.trim()}>
      {submitting ? 'sending…' : 'submit'}
    </button>
  </form>

  {#if flag}
    <p class="echo">
      <span class="chevron">&gt;</span>
      {@html flag}
    </p>
  {/if}

  {#if message}
    <p class="reply {status}">
      <span class="chevron">&gt;</span>
      {message}
    </p>
  {/if}
</div>

<style>
  .term {
    border: 1px solid var(--chrome-rule);
    background: var(--page-bg);
  }

  .term-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.5rem 0.75rem;
    border-bottom: 1px solid var(--chrome-rule);
  }

  .term-title {
    font-family: var(--mono);
    font-size: 0.72rem;
    letter-spacing: 0.02em;
    color: var(--text-dim);
  }

  .term-toggle {
    font-family: var(--mono);
    font-size: 0.72rem;
    color: var(--accent);
    background: none;
    border: none;
    cursor: pointer;
    padding: 0;
  }

  .term-toggle:hover {
    text-decoration: underline;
  }

  .config {
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    padding: 0.75rem;
    border-bottom: 1px solid var(--chrome-rule);
    background: var(--chrome-bg);
  }

  .config label {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    font-family: var(--mono);
    font-size: 0.72rem;
    color: var(--text-dim);
  }

  .config input {
    font-family: var(--mono);
    font-size: 0.82rem;
    color: var(--text);
    background: var(--bg);
    border: 1px solid var(--chrome-rule);
    padding: 0.4rem 0.55rem;
  }

  .config input:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 1px;
  }

  .prompt {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem;
  }

  .chevron {
    font-family: var(--mono);
    color: var(--accent);
    flex-shrink: 0;
  }

  .flag-input {
    flex: 1;
    min-width: 0;
    font-family: var(--mono);
    font-size: 0.92rem;
    color: var(--text);
    background: none;
    border: none;
    outline: none;
  }

  .flag-input::placeholder {
    color: var(--text-faint);
  }

  .flag-input:focus-visible {
    outline: none;
  }

  .run {
    font-family: var(--mono);
    font-size: 0.78rem;
    color: var(--bg);
    background: var(--text);
    border: 1px solid var(--text);
    padding: 0.4rem 0.7rem;
    cursor: pointer;
    flex-shrink: 0;
  }

  .run:hover:not(:disabled) {
    background: var(--accent);
    border-color: var(--accent);
  }

  .run:disabled {
    opacity: 0.4;
    cursor: default;
  }

  .reply {
    display: flex;
    gap: 0.5rem;
    margin: 0;
    padding: 0 0.75rem 0.85rem;
    font-family: var(--mono);
    font-size: 0.82rem;
    line-height: 1.5;
  }

  .reply .chevron {
    color: inherit;
  }

  .reply.good {
    color: var(--good);
  }

  .reply.bad {
    color: var(--bad);
  }

  .reply.error {
    color: var(--text-dim);
  }

  .echo {
    display: flex;
    gap: 0.5rem;
    margin: 0;
    padding: 0 0.75rem 0.85rem;
    font-family: var(--mono);
    font-size: 0.82rem;
    line-height: 1.5;
    color: var(--text-dim);
  }
</style>
