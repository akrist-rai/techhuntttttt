<script>
  import FlagForm from './lib/FlagForm.svelte';

  const imagePath = '/evidence_01.jpg';
  const imageName = 'evidence_01.jpg';
  const filePath = 'file:///home/player/challenges/social-engineering-101.md';

  // Set VITE_RCTF_API_BASE and VITE_RCTF_CHALL_ID in .env (see .env.example)
  // so the flag form is wired up out of the box. Players can still override
  // both from the "set endpoint" panel if they need to.
  const RCTF_API_BASE = import.meta.env.VITE_RCTF_API_BASE ?? '';
  const RCTF_CHALL_ID = import.meta.env.VITE_RCTF_CHALL_ID ?? '';

  function download() {
    const a = document.createElement('a');
    a.href = imagePath;
    a.download = imageName;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
</script>

<div class="chrome">
  <span class="glyph" aria-hidden="true">&#8249;</span>
  <span class="glyph dim" aria-hidden="true">&#8250;</span>
  <span class="glyph" aria-hidden="true">&#10227;</span>
  <div class="urlbar">
    <span class="lock" aria-hidden="true">&#128274;</span>
    <span class="url">{filePath}</span>
  </div>
  <span class="glyph dim" aria-hidden="true">&#9734;</span>
</div>

<main class="page">
  <img class="preview" src={imagePath} alt="Person lying on a bed, smiling toward the camera" />

  <div class="attachment">
    <button class="attachment-dl" type="button" on:click={download}>
      [ download ]
    </button>
  </div>

  <div class="submit-block">
    <FlagForm apiBase={RCTF_API_BASE} challId={RCTF_CHALL_ID} />
  </div>
</main>

<style>
  :global(:root) {
    --bg: #161217;
    --page-bg: #17141a;
    --chrome-bg: #211a22;
    --chrome-rule: #3a2430;
    --text: #d6d2d8;
    --text-dim: #8a8390;
    --text-faint: #5c5661;
    --accent: #c98fae;
    --good: #7fbf8f;
    --bad: #d98b8b;
    --mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  }

  :global(html, body) {
    margin: 0;
    background: var(--bg);
    color: var(--text);
  }

  :global(*) {
    box-sizing: border-box;
  }

  :global(#app) {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    font-family: var(--mono);
  }

  .chrome {
    display: flex;
    align-items: center;
    gap: 0.85rem;
    padding: 0.7rem 1.25rem;
    background: var(--chrome-bg);
    border-bottom: 1px solid var(--chrome-rule);
  }

  .glyph {
    font-size: 1.05rem;
    color: var(--text-dim);
    flex-shrink: 0;
    width: 1.1rem;
    text-align: center;
  }

  .glyph.dim {
    color: var(--text-faint);
  }

  .urlbar {
    flex: 1;
    max-width: 640px;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    min-width: 0;
    background: var(--bg);
    border: 1px solid var(--chrome-rule);
    padding: 0.4rem 0.75rem;
  }

  .lock {
    font-size: 0.8rem;
    opacity: 0.7;
    flex-shrink: 0;
  }

  .url {
    font-size: 0.85rem;
    color: var(--text-dim);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .page {
    flex: 1;
    width: 100%;
    padding: 2.75rem 4rem 4rem;
    animation: settle 0.35s ease-out;
  }

  @keyframes settle {
    from {
      opacity: 0;
      transform: translateY(6px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .page {
      animation: none;
    }
  }

  .attachment {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    max-width: 460px;
    margin: 0 0 2.25rem;
    font-size: 1rem;
  }

  .attachment-dl {
    font-family: var(--mono);
    font-size: 0.95rem;
    color: var(--accent);
    background: none;
    border: none;
    cursor: pointer;
    padding: 0;
  }

  .attachment-dl:hover {
    text-decoration: underline;
  }

  .preview {
    display: block;
    max-width: 100%;
    max-height: 26rem;
    width: auto;
    border: 1px solid var(--chrome-rule);
    margin-bottom: 2.25rem;
  }

  .submit-block {
    max-width: 640px;
    border-top: 1px dashed var(--chrome-rule);
    padding-top: 1.4rem;
  }

  @media (max-width: 720px) {
    .page {
      padding: 1.75rem 1.25rem 3rem;
    }
  }
</style>
