<script>
  import { HuntFlagForm } from "@techhunt/ui";
  import { PUBLIC_HUB_ORIGIN } from "$env/static/public";

  let body = $state('{"theme":"dark"}');
  let out = $state("(no output yet)");
  let whoOut = $state("(no output yet)");
  let sending = $state(false);
  let checking = $state(false);

  /** @param {string} str */
  function escapeHtml(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  /**
   * Best-effort "syntax highlighting" for the response panels: pretty-print
   * valid JSON and wrap tokens in spans for CSS coloring. Falls back to
   * plain escaped text for anything that isn't valid JSON (e.g. network
   * error strings), so this never hides or alters the actual response.
   * @param {string} raw
   */
  function highlightJson(raw) {
    let text = raw;
    try {
      text = JSON.stringify(JSON.parse(raw), null, 2);
    } catch {
      return escapeHtml(raw);
    }
    const escaped = escapeHtml(text);
    return escaped.replace(
      /("(?:\\u[a-fA-F0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\btrue\b|\bfalse\b|\bnull\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/g,
      /** @param {string} match */
      (match) => {
        let cls = "cm-json-number";
        if (/^"/.test(match)) {
          cls = /:\s*$/.test(match) ? "cm-json-key" : "cm-json-string";
        } else if (match === "true" || match === "false") {
          cls = "cm-json-bool";
        } else if (match === "null") {
          cls = "cm-json-null";
        }
        return `<span class="${cls}">${match}</span>`;
      },
    );
  }

  let outHtml = $derived(highlightJson(out));
  let whoOutHtml = $derived(highlightJson(whoOut));

  async function send() {
    sending = true;
    try {
      const res = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
      });
      out = await res.text();
    } catch (e) {
      out = "ERROR: " + (e instanceof Error ? e.message : String(e));
    } finally {
      sending = false;
    }
  }

  async function who() {
    checking = true;
    try {
      const res = await fetch("/api/whoami");
      whoOut = await res.text();
    } catch (e) {
      whoOut = "ERROR: " + (e instanceof Error ? e.message : String(e));
    } finally {
      checking = false;
    }
  }
</script>

<svelte:head>
  <title>Config Service — Internal Console</title>
</svelte:head>

<div class="cm-page">
  <header class="cm-topbar">
    <div class="cm-topbar-inner">
      <div class="cm-brand">
        <span class="cm-brand-mark">CS</span>
        <div class="cm-brand-text">
          <span class="cm-brand-name">Config Service</span>
          <span class="cm-brand-sub">internal console · settings-api</span>
        </div>
      </div>
      <div class="cm-topbar-meta">
        <span class="cm-status"><span class="cm-status-dot"></span>process: up</span>
        <span class="cm-topbar-divider">|</span>
        <span>runtime: node (adapter-node)</span>
      </div>
    </div>
  </header>

  <div class="cm-shell">
    <aside class="cm-sidebar">
      <h2 class="cm-sidebar-title">API Reference</h2>

      <article class="cm-doc">
        <div class="cm-doc-head">
          <span class="cm-method cm-method-post">POST</span>
          <code class="cm-doc-path">/api/settings</code>
        </div>
        <p class="cm-doc-desc">
          Deep-merges the JSON request body onto this request's default
          configuration object and returns the merged result as
          <code>cfg</code>. Any key present in the body is written into the
          target verbatim; no key allowlist or schema validation is applied.
        </p>
      </article>

      <article class="cm-doc">
        <div class="cm-doc-head">
          <span class="cm-method cm-method-get">GET</span>
          <code class="cm-doc-path">/api/whoami</code>
        </div>
        <p class="cm-doc-desc">
          Resolves the caller's identity/context from a freshly constructed
          object for the current request and reports whether it carries
          elevated access. No credentials are required in this environment.
        </p>
      </article>

      <article class="cm-doc cm-doc-diag">
        <div class="cm-doc-head">
          <span class="cm-method cm-method-get">GET</span>
          <code class="cm-doc-path">/bundle.js</code>
        </div>
        <p class="cm-doc-desc">
          Diagnostics build of this service's merge and identity logic, left
          readable for field troubleshooting. See Diagnostics below.
        </p>
      </article>
    </aside>

    <main class="cm-main">
      <section class="cm-block">
        <div class="cm-block-head">
          <h2 class="cm-block-title">Settings override</h2>
          <span class="cm-block-tag">config service</span>
        </div>

        <div class="cm-pair">
          <div class="cm-card">
            <div class="cm-card-bar">
              <span class="cm-method cm-method-post">POST</span>
              <span class="cm-card-path">/api/settings</span>
              <span class="cm-panel-tag">REQUEST</span>
            </div>
            <label class="cm-field-label" for="settings-body">Body (raw JSON, sent as-is)</label>
            <textarea
              id="settings-body"
              bind:value={body}
              rows="7"
              spellcheck="false"
              class="cm-textarea"
            ></textarea>
            <button class="cm-btn cm-btn-primary" onclick={send} disabled={sending}>
              {sending ? "Sending…" : "Send request"}
            </button>
          </div>

          <div class="cm-card">
            <div class="cm-card-bar">
              <span class="cm-panel-tag cm-panel-tag-resp">RESPONSE</span>
            </div>
            <pre class="cm-json-view">{@html outHtml}</pre>
          </div>
        </div>
      </section>

      <section class="cm-block">
        <div class="cm-block-head">
          <h2 class="cm-block-title">Identity check</h2>
          <span class="cm-block-tag">config service</span>
        </div>

        <div class="cm-pair">
          <div class="cm-card">
            <div class="cm-card-bar">
              <span class="cm-method cm-method-get">GET</span>
              <span class="cm-card-path">/api/whoami</span>
              <span class="cm-panel-tag">REQUEST</span>
            </div>
            <p class="cm-card-note">No request body. Returns the resolved identity for this request.</p>
            <button class="cm-btn cm-btn-primary" onclick={who} disabled={checking}>
              {checking ? "Checking…" : "Send request"}
            </button>
          </div>

          <div class="cm-card">
            <div class="cm-card-bar">
              <span class="cm-panel-tag cm-panel-tag-resp">RESPONSE</span>
            </div>
            <pre class="cm-json-view">{@html whoOutHtml}</pre>
          </div>
        </div>
      </section>

      <section class="cm-diagnostics">
        <div class="cm-block-head">
          <h2 class="cm-block-title">Diagnostics</h2>
          <span class="cm-block-tag cm-block-tag-warn">debug build</span>
        </div>
        <div class="cm-diag-row">
          <div>
            <div class="cm-diag-label">Server bundle</div>
            <p class="cm-diag-desc">
              Deployed merge/identity module, served verbatim so support
              engineers can trace config-propagation issues in the field
              without a source checkout.
            </p>
          </div>
          <a href="/bundle.js" class="cm-btn cm-btn-ghost">Open /bundle.js →</a>
        </div>
      </section>

      <section>
        <HuntFlagForm slug="config-merge" hubOrigin={PUBLIC_HUB_ORIGIN} />
      </section>
    </main>
  </div>
</div>
