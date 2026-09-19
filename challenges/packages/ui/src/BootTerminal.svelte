<!--
  Cold-boot terminal intro. Ported from fightclub-akrist-main/FightClub.jsx's
  `Boot` component (React) — same line-by-line typed-log behavior, the
  same click-anywhere-to-skip escape hatch, and the exact `.boot` /
  `.boot pre` / `.blk` cursor CSS (including the blink keyframes) — just
  rewritten with Svelte 5 runes instead of useState/useEffect, and with
  `lines` passed in per-site instead of Fight Club's hardcoded copy.
-->
<script>
  let { lines, onDone } = $props();

  let out = $state(/** @type {string[]} */ ([]));
  let gone = $state(false);

  function finish() {
    gone = true;
    setTimeout(() => onDone?.(), 600);
  }

  $effect(() => {
    let li = 0;
    const t = setInterval(() => {
      out = [...out, lines[li]];
      li++;
      if (li >= lines.length) {
        clearInterval(t);
        setTimeout(finish, 1300);
      }
    }, 460);
    return () => clearInterval(t);
  });
</script>

<div class={"boot" + (gone ? " gone" : "")} onclick={finish} role="presentation">
  <pre>{out.join("\n")}<span class="blk"></span></pre>
  <div class="skip">[ click anywhere to skip ]</div>
</div>

<style>
  .boot {
    position: fixed;
    inset: 0;
    z-index: 9800;
    background: #040405;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 0 9vw;
    cursor: pointer;
    transition: opacity 0.6s ease;
  }
  .boot.gone {
    opacity: 0;
    pointer-events: none;
  }
  .boot pre {
    font-family: 'Share Tech Mono', 'Courier New', monospace;
    color: var(--hunt-accent, #7cc6bc);
    font-size: clamp(12px, 2vw, 17px);
    line-height: 1.9;
    margin: 0;
    white-space: pre-wrap;
  }
  .boot .skip {
    margin-top: 30px;
    font-family: 'Share Tech Mono', 'Courier New', monospace;
    font-size: 11px;
    letter-spacing: 0.24em;
    color: #56544d;
  }
  .boot .blk {
    background: var(--hunt-accent, #7cc6bc);
    display: inline-block;
    width: 0.6em;
    height: 1.05em;
    vertical-align: -0.15em;
    animation: blink 1s steps(1) infinite;
  }
  @keyframes blink {
    50% { opacity: 0; }
  }
  @media (prefers-reduced-motion: reduce) {
    .boot .blk { animation: none; }
  }
</style>
