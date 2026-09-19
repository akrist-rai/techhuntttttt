<script>
  import { HuntFlagForm } from "@techhunt/ui";
  import { PUBLIC_HUB_ORIGIN } from "$env/static/public";

  const visitorDigits = "004217".split("");

  const webringLinks = [
    "xXglitterkittenXx's lair",
    "byte-witch's spellbook",
    "n0stalgianet ring hub",
    "modemsong.mid archive",
  ];
</script>

<svelte:head>
  <title>~pixelwren's homepage</title>
</svelte:head>

<div class="mx-auto max-w-2xl px-4 py-5 font-comic">
  <!-- rainbow rave banner -->
  <div
    class="p-2 text-center text-xl font-bold text-black"
    style="background: repeating-linear-gradient(45deg, #ff00ff, #ff00ff 10px, #00ffff 10px, #00ffff 20px); text-shadow: 1px 1px 0 #fff;"
  >
    ✧･ﾟ: *✧･ﾟ:* welcome 2 my homepage *:･ﾟ✧*:･✧ ･ﾟ
  </div>

  <!-- marquee scrolling banner -->
  <div class="marquee-wrap mt-2">
    <span class="marquee-track">
      ★☆★ thanx for visiting ★☆★ dont forget 2 sign my guestbook below ★☆★ this site is 100%
      hand coded, NO frameworks (i lie, its sveltekit) ★☆★ email me anytime ★☆★ webring linkage
      down at the bottom ★☆★
    </span>
  </div>

  <!-- under construction strip -->
  <div class="mt-2 flex items-center justify-center gap-2 py-1 text-center font-bold" style="color: #ffff00;">
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <polygon points="12,2 22,20 2,20" fill="#ff9900" stroke="#000" stroke-width="1.5" />
      <text x="12" y="18" text-anchor="middle" font-size="12" font-weight="bold" fill="#000">!</text>
    </svg>
    <span class="blink">under construction since 1999! best viewed at 800x600!</span>
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <polygon points="12,2 22,20 2,20" fill="#ff9900" stroke="#000" stroke-width="1.5" />
      <text x="12" y="18" text-anchor="middle" font-size="12" font-weight="bold" fill="#000">!</text>
    </svg>
  </div>

  <!-- badges row -->
  <div class="mt-2 flex flex-wrap items-center justify-center gap-2">
    <span class="retro-badge">📡 best viewed in Netscape Navigator @ 800x600</span>
    <span class="retro-badge">💾 optimized for 56k</span>
    <span class="retro-badge font-mono-retro">no cookies, all vibes</span>
  </div>

  <div class="gaudy-divider" aria-hidden="true"></div>

  <!-- about me panel -->
  <div class="retro-panel p-4">
    <h2 class="chunky-text mb-2 text-lg font-bold" style="color: var(--hunt-border);">
      ~*~ about me ~*~
    </h2>
    <p>
      hi!! im pixelwren, i make guestbooks and other web stuff. this site is my little corner of
      the internet, hand-decorated with genuine 1999 tackiness. sign my guestbook below pls, i
      read <em>every single entry</em> &lt;3
    </p>
    <p class="font-serif-retro mt-2 text-sm italic" style="color: var(--hunt-muted);">
      "the web was supposed to be weird and personal. i'm doing my part."
    </p>
    <p class="font-mono-retro mt-3 rounded border-2 border-dashed p-2 text-xs" style="border-color: var(--hunt-accent); color: var(--hunt-muted); background: var(--hunt-input-bg);">
      guestbook script by my friend <b style="color: var(--hunt-accent);">0xLoom</b> (github: same
      handle). dude has like <b>200 tiny repos</b> up there and one of them is <u>literally called
      "guestbook"</u> — go find it if you're curious how the sausage gets made.
    </p>
  </div>

  <div class="gaudy-divider" aria-hidden="true"></div>

  <!-- guestbook / flag form panel -->
  <div class="retro-panel p-4">
    <h2 class="chunky-text mb-2 text-lg font-bold" style="color: var(--hunt-border);">
      ✍️ sign my guestbook!
    </h2>
    <p class="mb-3 text-sm">
      leave your mark below. no html allowed (jk. jk?? ...jk. probably.)
    </p>
    <HuntFlagForm slug="guestbook" hubOrigin={PUBLIC_HUB_ORIGIN} />
  </div>

  <div class="gaudy-divider" aria-hidden="true"></div>

  <!-- links / hobbies panel, extra chaos -->
  <div class="retro-panel p-4 font-serif-retro">
    <h2 class="chunky-text mb-2 text-lg font-bold" style="color: var(--hunt-border);">
      my faaave links
    </h2>
    <ul class="ml-5 list-disc space-y-1 text-sm">
      <li><span style="color: var(--hunt-cyan);">my midi collection (coming soon)</span></li>
      <li><span style="color: var(--hunt-hotpink);">pixel art gallery (17 gifs and counting)</span></li>
      <li><span style="color: var(--hunt-orange);">awards this site has won (0, but someday)</span></li>
    </ul>
  </div>

  <!-- visitor counter -->
  <div class="mt-4 flex flex-col items-center gap-1">
    <p class="font-mono-retro text-xs" style="color: var(--hunt-muted);">you are visitor number</p>
    <div class="odometer" role="img" aria-label={`visitor number ${visitorDigits.join('')}`}>
      {#each visitorDigits as d}
        <span class="digit">{d}</span>
      {/each}
    </div>
    <p class="font-mono-retro text-xs" style="color: var(--hunt-muted);">since counter last broke, march 2003</p>
  </div>

  <!-- webring footer strip -->
  <div class="webring mt-4 p-3 text-center">
    <p class="chunky-text font-bold" style="color: var(--hunt-accent);">▲▽ pixelwren's webring ▽▲</p>
    <p class="font-mono-retro mt-1 text-xs" style="color: var(--hunt-fg);">
      &lt;&lt; prev &nbsp;|&nbsp;
      {#each webringLinks as site, i}
        <span style="color: var(--hunt-muted);">{site}</span>{i < webringLinks.length - 1 ? ' · ' : ''}
      {/each}
      &nbsp;|&nbsp; next &gt;&gt;
    </p>
  </div>

  <hr class="mt-4" style="border-color: #6666ff; border-style: dashed;" />
  <p class="py-2 text-center text-xs" style="color: var(--hunt-muted);">
    page last updated: never · made with a &lt;table&gt; layout in spirit, if not in code
  </p>
</div>
