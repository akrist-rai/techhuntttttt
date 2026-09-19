<script>
  import { HuntFlagForm, BootTerminal } from "@techhunt/ui";
  import { PUBLIC_HUB_ORIGIN } from "$env/static/public";
  import TerminalPanel from "$lib/TerminalPanel.svelte";
  import IntakeLog from "$lib/IntakeLog.svelte";

  let booting = $state(true);
  const bootLines = [
    "> establishing connection to archival intake . . .",
    "> the vault accepts anything. it has never once rejected a file.",
    "> filename sanitization: not implemented. nobody has asked why yet.",
    "> document-type detector: online",
    "> detector implementation: shells out to a system binary. this is fine.",
    "> retention policy: indefinite. verification: none.",
    "> access control layer: not found. proceeding without it.",
    "> last security review: unscheduled. still unscheduled.",
    "> initializing intake terminal . . . ok",
  ];

  let filename = $state("notes.txt");
  let content = $state("hello");
  let uploadOut = $state("(nothing archived yet)");
  let uploading = $state(false);

  let previewName = $state("notes.txt");
  let previewOut = $state("(no inspection run yet)");
  let inspecting = $state(false);

  async function upload() {
    uploading = true;
    try {
      const res = await fetch("/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ filename, content }),
      });
      uploadOut = await res.text();
    } finally {
      uploading = false;
    }
  }

  async function preview() {
    inspecting = true;
    try {
      const res = await fetch("/preview?name=" + encodeURIComponent(previewName));
      previewOut = await res.text();
    } finally {
      inspecting = false;
    }
  }
</script>

<svelte:head>
  <title>The Vault — Document Intake</title>
</svelte:head>

{#if booting}
  <BootTerminal lines={bootLines} onDone={() => (booting = false)} />
{/if}

<main class="mx-auto max-w-3xl px-6 py-10">
  <div class="vault-masthead">
    <span class="vault-dot" aria-hidden="true"></span>
    <span class="vault-masthead-title">VAULT INTAKE TERMINAL</span>
    <span class="vault-masthead-fill"></span>
    <span class="vault-tag">RETENTION: INDEFINITE</span>
    <span class="vault-tag">VERIFICATION: NONE</span>
  </div>

  <h1 class="mt-6 text-2xl font-bold" style="color: var(--hunt-accent);">🏛 THE VAULT — Document Intake</h1>
  <p class="mt-1 text-sm" style="color: var(--hunt-muted);">
    Upload any document for archival. No format restrictions — we accept everything.
  </p>

  <div class="mt-4 flex flex-wrap gap-2">
    <span class="vault-badge">FORMAT RESTRICTIONS: NONE</span>
    <span class="vault-badge">SANITIZATION: NONE</span>
    <span class="vault-badge">DETECTOR: file(1)</span>
  </div>

  <div class="mt-8 grid gap-5 md:grid-cols-2">
    <TerminalPanel label="Intake" index="STAGE 01">
      <p class="text-xs uppercase tracking-widest" style="color: var(--hunt-muted);">
        Submit a document for archival
      </p>

      <label class="mt-4 block text-xs" style="color: var(--hunt-muted);" for="vault-filename">filename</label>
      <input id="vault-filename" bind:value={filename} class="vault-input mt-1" />

      <label class="mt-3 block text-xs" style="color: var(--hunt-muted);" for="vault-content">content</label>
      <textarea id="vault-content" bind:value={content} rows="4" class="vault-input mt-1"></textarea>

      <button onclick={upload} disabled={uploading} class="vault-btn mt-3">
        {uploading ? "ARCHIVING…" : "Archive Document"}
      </button>

      <p class="vault-out-label mt-4">stdout</p>
      <pre class="vault-out">{uploadOut}</pre>
    </TerminalPanel>

    <TerminalPanel label="Inspect" index="STAGE 02">
      <p class="text-xs uppercase tracking-widest" style="color: var(--hunt-muted);">
        Run the document-type detector against an archived file
      </p>

      <label class="mt-4 block text-xs" style="color: var(--hunt-muted);" for="vault-preview-name">document name</label>
      <input id="vault-preview-name" bind:value={previewName} class="vault-input mt-1" />

      <button onclick={preview} disabled={inspecting} class="vault-btn mt-3">
        {inspecting ? "INSPECTING…" : "Run Detector"}
      </button>

      <p class="vault-out-label mt-4">stdout</p>
      <pre class="vault-out">{previewOut}</pre>
    </TerminalPanel>
  </div>

  <div class="mt-6">
    <IntakeLog />
  </div>

  <section class="mt-8 border-t pt-6" style="border-color: var(--hunt-border);">
    <p class="mb-3 text-xs uppercase tracking-widest" style="color: var(--hunt-muted);">Stage 03 · Authenticate</p>
    <HuntFlagForm slug="the-vault" hubOrigin={PUBLIC_HUB_ORIGIN} />
  </section>

  <footer class="mt-10 text-center text-[10px] uppercase tracking-widest" style="color: var(--hunt-muted);">
    the vault remembers everything you give it — and runs some of it, too.
  </footer>
</main>

<style>
  .vault-masthead {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    border: 1px solid var(--hunt-border);
    background: var(--hunt-panel);
    border-radius: 6px;
    padding: 0.5rem 0.75rem;
    font-family: var(--hunt-mono);
    font-size: 0.68rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--hunt-muted);
  }
  .vault-masthead-title {
    color: var(--hunt-fg);
  }
  .vault-masthead-fill {
    flex: 1;
  }
  .vault-tag {
    color: var(--hunt-accent);
    border: 1px solid var(--hunt-border);
    border-radius: 4px;
    padding: 0.1rem 0.4rem;
  }
  .vault-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--hunt-accent);
    box-shadow: 0 0 8px var(--hunt-accent);
    animation: vault-pulse 1.6s ease-in-out infinite;
    flex: none;
  }
  @keyframes vault-pulse {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.35;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .vault-dot {
      animation: none;
    }
  }

  .vault-badge {
    font-family: var(--hunt-mono);
    font-size: 0.65rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--hunt-muted);
    border: 1px solid var(--hunt-border);
    border-radius: 999px;
    padding: 0.2rem 0.6rem;
  }

  .vault-input {
    width: 100%;
    border-radius: 6px;
    border: 1px solid var(--hunt-border);
    background: var(--hunt-input-bg);
    color: var(--hunt-fg);
    padding: 0.6rem 0.75rem;
    font-family: var(--hunt-mono);
    font-size: 0.85rem;
  }
  .vault-input:focus {
    outline: none;
    border-color: var(--hunt-accent);
    box-shadow: 0 0 0 1px var(--hunt-accent);
  }

  .vault-btn {
    display: inline-block;
    border-radius: 6px;
    padding: 0.55rem 1rem;
    font-family: var(--hunt-mono);
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    background: var(--hunt-accent);
    color: var(--hunt-accent-fg);
    border: none;
    cursor: pointer;
  }
  .vault-btn:disabled {
    opacity: 0.6;
    cursor: progress;
  }

  .vault-out-label {
    font-family: var(--hunt-mono);
    font-size: 0.65rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--hunt-muted);
  }
  .vault-out {
    margin-top: 0.25rem;
    max-height: 12rem;
    overflow: auto;
    border-radius: 6px;
    border: 1px solid var(--hunt-border);
    background: var(--hunt-panel-alt);
    padding: 0.75rem;
    font-family: var(--hunt-mono);
    font-size: 0.8rem;
    white-space: pre-wrap;
    word-break: break-word;
  }
</style>
