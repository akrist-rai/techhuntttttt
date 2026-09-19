<!--
  Fixed film-grain + vignette overlay. Ported verbatim (markup + CSS +
  keyframes) from techincalcommittee-main/src/index.css (`.amb-grain`,
  `.amb-vignette`, `@keyframes grain`, lines ~202-219 and ~1405-1417),
  which itself is a straight lift of the same overlay in
  fightclub-akrist-main/FightClub.jsx (`.grain`/`.vig`). Shared here so
  every dark-themed challenge site gets the identical, real atmosphere
  instead of a reimplementation.
-->
<div class="amb-grain"></div>
<div class="amb-vignette"></div>

<style>
  .amb-grain {
    position: fixed;
    inset: -50px;
    z-index: 9000;
    pointer-events: none;
    mix-blend-mode: overlay;
    opacity: 0.045;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E");
    animation: grain 0.5s steps(4) infinite;
  }
  .amb-vignette {
    position: fixed;
    inset: 0;
    z-index: 9001;
    pointer-events: none;
    background: radial-gradient(130% 100% at 50% 40%, transparent 55%, rgba(0, 0, 0, 0.55) 100%);
  }
  @keyframes grain {
    0% { transform: translate(0, 0); }
    10% { transform: translate(-3%, -5%); }
    20% { transform: translate(-8%, 3%); }
    30% { transform: translate(5%, -9%); }
    40% { transform: translate(-3%, 9%); }
    50% { transform: translate(-8%, 5%); }
    60% { transform: translate(9%, 0); }
    70% { transform: translate(0, 7%); }
    80% { transform: translate(-9%, 0); }
    90% { transform: translate(5%, 5%); }
    100% { transform: translate(0, 0); }
  }
  @media (prefers-reduced-motion: reduce) {
    .amb-grain { animation: none; }
  }
</style>
