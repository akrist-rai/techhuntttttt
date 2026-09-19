<!--
  Purely decorative "archival intake log" — a static, looping list of
  fake document names to sell the atmosphere of a vault that has been
  quietly swallowing files for a long time. No network calls, no real
  data. Auto-scrolls; respects prefers-reduced-motion.
-->
<script>
  const entries = [
    { name: "third_quarter_layoffs_FINAL_v3.docx", ago: "2m" },
    { name: "witness_statement_unredacted.pdf", ago: "9m" },
    { name: "board_minutes_do_not_distribute.txt", ago: "14m" },
    { name: "settlement_agreement_confidential.pdf", ago: "22m" },
    { name: "backup_of_backup_of_backup.tar", ago: "31m" },
    { name: "internal_memo_re_the_incident.eml", ago: "47m" },
    { name: "expense_report_creative_accounting.xlsx", ago: "1h" },
    { name: "resignation_letter_draft_17.docx", ago: "1h" },
    { name: "audit_findings_suppressed.pdf", ago: "2h" },
    { name: "personnel_file_redacted(1).pdf", ago: "3h" },
    { name: "shredder_maintenance_log.csv", ago: "5h" },
    { name: "notes.txt", ago: "6h" },
  ];
  // Duplicated once so the CSS scroll loop can wrap seamlessly.
  const loop = [...entries, ...entries];
</script>

<div class="ilog">
  <header class="ilog-head">
    <span>Intake Log</span>
    <span class="ilog-fill"></span>
    <span class="ilog-live">● live</span>
  </header>
  <div class="ilog-viewport">
    <ul class="ilog-track">
      {#each loop as e, i (i)}
        <li>
          <span class="ilog-name">{e.name}</span>
          <span class="ilog-ago">{e.ago} ago</span>
          <span class="ilog-status">archived</span>
        </li>
      {/each}
    </ul>
  </div>
</div>

<style>
  .ilog {
    border: 1px solid var(--hunt-border);
    background: var(--hunt-panel);
    border-radius: 8px;
    overflow: hidden;
    font-family: var(--hunt-mono, monospace);
  }
  .ilog-head {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.45rem 0.75rem;
    border-bottom: 1px solid var(--hunt-border);
    font-size: 0.68rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--hunt-muted);
  }
  .ilog-fill {
    flex: 1;
  }
  .ilog-live {
    color: var(--hunt-success);
    opacity: 0.85;
  }
  .ilog-viewport {
    max-height: 8.5rem;
    overflow: hidden;
    -webkit-mask-image: linear-gradient(to bottom, transparent, black 12%, black 88%, transparent);
    mask-image: linear-gradient(to bottom, transparent, black 12%, black 88%, transparent);
  }
  .ilog-track {
    list-style: none;
    margin: 0;
    padding: 0.4rem 0;
    animation: ilog-scroll 22s linear infinite;
  }
  .ilog-track li {
    display: flex;
    gap: 0.75rem;
    align-items: baseline;
    padding: 0.28rem 0.9rem;
    font-size: 0.78rem;
    color: var(--hunt-fg);
    white-space: nowrap;
  }
  .ilog-name {
    flex: 1 1 auto;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .ilog-ago {
    color: var(--hunt-muted);
    flex: none;
  }
  .ilog-status {
    color: var(--hunt-accent);
    font-size: 0.65rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    flex: none;
  }
  @keyframes ilog-scroll {
    from {
      transform: translateY(0);
    }
    to {
      transform: translateY(-50%);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .ilog-track {
      animation: none;
    }
    .ilog-viewport {
      overflow-y: auto;
    }
  }
</style>
