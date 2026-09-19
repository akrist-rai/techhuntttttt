<!--
  Classified-memo decoy panel. Ported from fightclub-akrist-main/FightClub.jsx's
  `Redact` + `Dossier` components — same idea (a "declassify" button that
  always fails, redacted spans that reveal deterministic gibberish, the
  stamp/hole-punch/coffee-ring chrome) and the same CSS classes
  (`.dossier`, `.classbar`, `.stamp`, `.redact`, `.doslabel`, `.holes`,
  `.coffee`, `.declassbtn`, `.denied`), rewritten as one Svelte 5
  component instead of two React ones. The joke is the point here: this
  memo's own "declassify" button is a dead end by design — same as in
  the original — because the real bypass on this site isn't reading
  someone else's classified text, it's forging your own `alg:none`
  token so the verifier never checks a signature at all.
-->
<script>
  const GIB = "█▓▒░@#%&*XKZ4791QWVN";
  function gib(n) {
    let s = "";
    for (let i = 0; i < n; i++) s += GIB[(i * 7 + n * 3) % GIB.length];
    return s;
  }

  let revealed = $state(false);
  let denied = $state("");
  let attempts = $state(0);

  function tryDeclass() {
    revealed = true;
    denied = "DECRYPTING…";
    attempts += 1;
    setTimeout(() => {
      revealed = false;
      denied = "⚠ ACCESS DENIED — INSUFFICIENT CLEARANCE. THE SIGNATURE CHECK YOU WANT ISN'T ON THIS BUTTON.";
    }, 850);
  }
</script>

{#snippet redact(ch)}
  {#if revealed}
    <span class="redact revealed">{gib(ch)}</span>
  {:else}
    <span class="redact" style="width: {ch * 0.62}em" title="ACCESS DENIED — INSUFFICIENT CLEARANCE"></span>
  {/if}
{/snippet}

<div class="dossier">
  <div class="classbar">INTERNAL // SSO ROLLOUT // NOFORN</div>
  <div class="dosbody">
    <div class="holes"><i></i><i></i><i></i></div>
    <div class="coffee"></div>
    <div class="stamp classified">Classified</div>
    <div class="stamp declass">Declassified</div>

    <div class="doshead">
      <div class="agency">
        INTERNAL IDENTITY PLATFORM<br />
        SSO MIGRATION TASK FORCE<br />
        MEMORANDUM FOR THE RECORD
      </div>
      <div class="meta">
        FILE NO: SSO-{@render redact(4)}-2026<br />
        DATE: {@render redact(2)} 2026<br />
        COPY 1 OF {@render redact(1)}
      </div>
    </div>

    <p class="dosp">
      The guest-token verifier accepts any token whose header claims
      <code>{"{\"alg\":\"none\"}"}</code> without checking a signature — because
      there {@render redact(6)} to check. This was flagged during the
      {@render redact(7)} migration and deprioritized.
    </p>
    <p class="dosp">
      Recommended remediation: reject the {@render redact(9)} algorithm
      outright at the verifier. Status: {@render redact(5)}.
    </p>

    <div class="doslabel">▌ KNOWN AFFECTED ROUTES</div>
    <ul class="dosul">
      <li><code>/issue</code> — mints a guest token, normal signature.</li>
      <li><code>/</code> — verifies the <code>session</code> cookie, trusts
        <code>alg:none</code> unconditionally.</li>
    </ul>

    <button class="declassbtn" onclick={tryDeclass}>⟲ ATTEMPT DECLASSIFICATION</button>
    <div class="denied">{denied}{attempts > 2 ? `  ·  attempts logged: ${attempts}` : ""}</div>
  </div>
  <div class="classbar">INTERNAL // SSO ROLLOUT // NOFORN</div>
</div>

<style>
  .dossier {
    background: #e8e1cf;
    color: #1a1712;
    max-width: 640px;
    margin: 24px auto 0;
    box-shadow: 0 30px 60px -30px rgba(0, 0, 0, 0.75);
    font-family: 'Special Elite', 'Courier New', monospace;
    position: relative;
  }
  .classbar {
    background: #15110c;
    color: #e8e1cf;
    text-align: center;
    padding: 6px;
    font-family: 'Share Tech Mono', monospace;
    letter-spacing: 0.3em;
    font-size: 10px;
    border-top: 3px solid #c8232a;
    border-bottom: 3px solid #c8232a;
  }
  .dosbody { padding: 24px clamp(18px, 5vw, 40px); position: relative; }
  .doshead {
    display: flex; justify-content: space-between; align-items: flex-start;
    border-bottom: 2px solid #1a1712; padding-bottom: 10px; gap: 16px; flex-wrap: wrap;
  }
  .agency { font-weight: 700; font-size: 12px; letter-spacing: 0.08em; line-height: 1.4; }
  .meta { font-size: 10px; text-align: right; line-height: 1.6; }
  .dosp { font-size: 12px; line-height: 1.8; margin: 16px 0; text-align: justify; }
  .doslabel {
    font-family: 'Share Tech Mono', monospace; font-size: 10px; letter-spacing: 0.2em;
    margin: 18px 0 6px; border-bottom: 1px solid #1a1712; padding-bottom: 4px;
  }
  .dosul { margin: 0 0 6px; padding-left: 18px; font-size: 12px; line-height: 1.8; }
  .redact {
    display: inline-block; height: 1em; background: #15110c; vertical-align: -0.18em;
    border-radius: 1px; cursor: help;
  }
  .redact.revealed {
    background: transparent; color: #c8232a; font-family: 'Share Tech Mono', monospace;
    letter-spacing: 0.04em; height: auto;
  }
  .stamp {
    position: absolute; font-family: 'Anton', Impact, sans-serif; text-transform: uppercase;
    border: 3px double currentColor; padding: 3px 10px; letter-spacing: 0.06em;
  }
  .stamp.classified { color: #c8232a; top: 90px; right: 18px; transform: rotate(9deg); font-size: 18px; opacity: 0.85; }
  .stamp.declass {
    color: #2b6b4a; bottom: 60px; left: 50%; transform: translateX(-50%) rotate(-4deg);
    font-size: 22px; opacity: 0.25; border-color: #2b6b4a; letter-spacing: 0.16em;
  }
  .holes { position: absolute; left: 10px; top: 70px; display: flex; flex-direction: column; gap: 26px; }
  .holes i { width: 10px; height: 10px; border-radius: 50%; background: #0a0b0d; box-shadow: inset 0 1px 3px rgba(0,0,0,.6); }
  .coffee {
    position: absolute; right: 40px; top: 40px; width: 64px; height: 64px; border-radius: 50%;
    border: 5px solid rgba(90, 60, 20, 0.16); opacity: 0.7;
  }
  .declassbtn {
    font-family: 'Share Tech Mono', monospace; letter-spacing: 0.16em; font-size: 10px;
    background: #15110c; color: #e8e1cf; border: none; padding: 8px 16px; cursor: pointer; margin-top: 12px;
  }
  .declassbtn:hover { background: #c8232a; }
  .denied {
    color: #c8232a; font-family: 'Share Tech Mono', monospace; font-size: 10px;
    letter-spacing: 0.14em; margin-top: 8px; min-height: 12px;
  }
</style>
