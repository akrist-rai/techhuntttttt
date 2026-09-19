<!--
  Reusable "terminal chrome" console panel: a bordered frame with a
  labeled header bar (stage index + title + three status lights), used
  to stage the intake/inspect forms and match the boot terminal's mood.
  Purely presentational — behavior lives in the caller.
-->
<script>
  let { label, index = "", children } = $props();
</script>

<section class="vp">
  <header class="vp-head">
    {#if index}<span class="vp-index">{index}</span>{/if}
    <span class="vp-label">{label}</span>
    <span class="vp-fill"></span>
    <span class="vp-lights" aria-hidden="true">
      <i></i><i></i><i></i>
    </span>
  </header>
  <div class="vp-body">
    {@render children?.()}
  </div>
</section>

<style>
  .vp {
    position: relative;
    border: 1px solid var(--hunt-border);
    background: var(--hunt-panel);
    border-radius: 8px;
    overflow: hidden;
  }
  .vp-head {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.45rem 0.75rem;
    border-bottom: 1px solid var(--hunt-border);
    background: var(--hunt-panel-alt, var(--hunt-panel));
    font-family: var(--hunt-mono, monospace);
    font-size: 0.68rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }
  .vp-index {
    color: var(--hunt-accent);
    font-weight: 700;
  }
  .vp-label {
    color: var(--hunt-fg);
  }
  .vp-fill {
    flex: 1;
  }
  .vp-lights {
    display: flex;
    gap: 0.3rem;
  }
  .vp-lights i {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--hunt-border);
    display: inline-block;
  }
  .vp-lights i:first-child {
    background: var(--hunt-accent);
    opacity: 0.65;
  }
  .vp-body {
    padding: 1rem;
  }
</style>
