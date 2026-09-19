<script>
  import { HuntFlagForm } from "@techhunt/ui";
  import teamCulture from "$lib/assets/team-culture.jpg";
  import { PUBLIC_HUB_ORIGIN } from "$env/static/public";
</script>

<svelte:head>
  <title>GreenLeaf Notes — closed beta</title>
  <meta name="description" content="GreenLeaf Notes: the last notes app you'll ever need. Small team, closed beta." />
</svelte:head>

<div class="relative z-10">
  <header class="gl-nav">
    <div class="mx-auto flex max-w-5xl items-center justify-between px-6 py-3.5">
      <div class="flex items-center gap-2.5">
        <span class="gl-logo-mark">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 19.5V5.2C4 4 5 3 6.3 3H18a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6.5a2.5 2.5 0 0 1 0-5H20" />
          </svg>
        </span>
        <span class="gl-wordmark">GreenLeaf</span>
      </div>
      <nav class="hidden gap-7 text-sm font-medium sm:flex">
        <a href="#product" class="gl-navlink">Product</a>
        <a href="#team" class="gl-navlink">Team</a>
        <a href="#beta" class="gl-navlink">Beta</a>
      </nav>
      <a href="#beta" class="gl-btn-primary gl-btn-sm">Request access</a>
    </div>
  </header>

  <main>
    <!-- hero -->
    <section id="product" class="mx-auto grid max-w-5xl gap-14 px-6 pt-16 pb-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pt-20">
      <div>
        <span class="gl-badge gl-fade-up">
          <span class="gl-badge-dot"></span>
          Closed beta — invite only
        </span>

        <h1 class="gl-display gl-fade-up gl-delay-1 mt-5 text-[2.75rem] sm:text-6xl">
          Take notes.<br />Keep them <em>yours</em>.
        </h1>

        <p class="gl-fade-up gl-delay-2 mt-6 max-w-md text-lg leading-relaxed" style="color: var(--hunt-muted);">
          A small team building the last notes app you'll ever need. Right now that's three
          people, one repo, and a beta list that's growing a little faster than our backlog.
        </p>

        <div class="gl-fade-up gl-delay-3 mt-9 flex flex-wrap items-center gap-3">
          <a href="#beta" class="gl-btn-primary">Join the waitlist</a>
          <a href="#team" class="gl-btn-secondary">Meet the team</a>
        </div>

        <p class="gl-fade-up gl-delay-4 mt-8 text-xs font-medium tracking-wide" style="color: var(--hunt-muted);">
          Est. 2025 &middot; Closed beta &middot; Small team, opinionated defaults
        </p>
      </div>

      <div class="gl-hero-visual gl-fade-up gl-delay-2">
        <div class="gl-sticky-note gl-sticky-note--a">
          <div class="gl-line" style="width: 60%;"></div>
          <div class="gl-line" style="width: 90%;"></div>
          <div class="gl-line" style="width: 40%;"></div>
        </div>

        <div class="gl-photo-card">
          <img src={teamCulture} alt="The GreenLeaf team working together" class="h-72 w-full object-cover sm:h-80" />
        </div>

        <div class="gl-sticky-note gl-sticky-note--b">
          <div class="gl-line" style="width: 75%;"></div>
          <div class="gl-line" style="width: 50%;"></div>
        </div>
      </div>
    </section>

    <!-- features -->
    <section class="mx-auto max-w-5xl px-6 py-16">
      <span class="gl-eyebrow">Why GreenLeaf</span>
      <h2 class="gl-display mt-3 text-3xl sm:text-4xl">Built lean, on purpose.</h2>

      <div class="mt-10 grid gap-5 sm:grid-cols-3">
        <div class="gl-card p-6">
          <span class="gl-feature-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M13 2 4 14h6l-1 8 9-12h-6z" />
            </svg>
          </span>
          <h3 class="mt-4 font-semibold">Fast</h3>
          <p class="mt-2 text-sm leading-relaxed" style="color: var(--hunt-muted);">
            We optimize for shipping over shipping perfectly. Most days those turn out to be
            the same thing. Some days they very much don't.
          </p>
        </div>

        <div class="gl-card p-6">
          <span class="gl-feature-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18" />
            </svg>
          </span>
          <h3 class="mt-4 font-semibold">Simple IDs</h3>
          <p class="mt-2 text-sm leading-relaxed" style="color: var(--hunt-muted);">
            Every note gets a short, predictable ID, so links are easy to remember and easy
            to share. We'll tighten up exactly who can fetch what before the public launch.
          </p>
        </div>

        <div class="gl-card p-6">
          <span class="gl-feature-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="9" cy="8" r="3.2" /><path d="M2.5 20c.6-3.6 3.2-6 6.5-6s5.9 2.4 6.5 6" />
              <path d="M16 4.3c1.6.5 2.7 2 2.7 3.7S17.6 11.2 16 11.7" /><path d="M21.5 20c-.4-2.6-1.8-4.6-3.8-5.6" />
            </svg>
          </span>
          <h3 class="mt-4 font-semibold">Built for small teams</h3>
          <p class="mt-2 text-sm leading-relaxed" style="color: var(--hunt-muted);">
            No orgs, no seats, no admin console to configure. Just you, the people you share
            with, and the notes you actually meant to keep.
          </p>
        </div>
      </div>
    </section>

    <!-- team -->
    <section id="team" class="mx-auto max-w-5xl px-6 py-16">
      <span class="gl-eyebrow">Who's behind it</span>
      <h2 class="gl-display mt-3 text-3xl sm:text-4xl">Meet the team.</h2>
      <p class="mt-3 max-w-xl" style="color: var(--hunt-muted);">
        Two people, a growing beta list, and a Slack channel that's mostly emoji reacts.
      </p>

      <div class="mt-9 grid gap-5 sm:grid-cols-2">
        <div class="gl-card p-6">
          <div class="flex items-start gap-4">
            <div class="gl-avatar">R</div>
            <div>
              <div class="font-semibold">Rhea Kestrel</div>
              <div class="text-xs font-medium" style="color: var(--hunt-accent);">Founder &amp; Product</div>
              <p class="mt-2 text-sm leading-relaxed" style="color: var(--hunt-muted);">
                Ex-productivity-app burnout, now building the thing she always wanted. Runs
                the roadmap, the beta list, and most of the customer emails.
              </p>
            </div>
          </div>
        </div>

        <div class="gl-card p-6">
          <div class="flex items-start gap-4">
            <div class="gl-avatar">D</div>
            <div>
              <div class="font-semibold">Devlin "quietloom" Marsh</div>
              <div class="text-xs font-medium" style="color: var(--hunt-accent);">Backend, solo for now</div>
              <p class="mt-2 text-sm leading-relaxed" style="color: var(--hunt-muted);">
                Ships fast, commits often, still figuring out what a code review is. Pushes
                most side projects under the same handle he's used since college.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- waitlist + flag -->
    <section id="beta" class="mx-auto max-w-5xl px-6 py-16">
      <div class="gl-waitlist-panel rounded-2xl px-8 py-14 text-center sm:px-14">
        <span class="gl-eyebrow" style="color: color-mix(in srgb, var(--hunt-accent-fg) 85%, transparent);">
          <span class="gl-badge-dot" style="background: var(--hunt-accent-fg); box-shadow: 0 0 0 3px color-mix(in srgb, var(--hunt-accent-fg) 22%, transparent);"></span>
          Beta access
        </span>
        <h2 class="gl-display relative mt-4 text-3xl sm:text-4xl">Get on the list.</h2>
        <p class="relative mx-auto mt-3 max-w-md" style="color: color-mix(in srgb, var(--hunt-accent-fg) 85%, transparent);">
          We let a few more people in every couple of weeks. No spam — just the occasional
          "we broke prod, sorry" email.
        </p>

        <form class="relative mx-auto mt-7 flex max-w-md flex-col gap-3 sm:flex-row" onsubmit={(e) => e.preventDefault()}>
          <input type="email" required placeholder="you@company.com" class="gl-input flex-1" />
          <button type="submit" class="gl-btn-sm rounded-lg px-5 py-2.5 text-sm font-semibold" style="background: var(--hunt-accent-fg); color: var(--hunt-accent);">
            Request invite
          </button>
        </form>
      </div>

      <div class="mx-auto mt-10 max-w-md">
        <span class="gl-eyebrow">Already have a flag</span>
        <h3 class="gl-display mt-3 text-2xl">Submit it here.</h3>
        <div class="mt-5">
          <HuntFlagForm slug="notes-api" hubOrigin={PUBLIC_HUB_ORIGIN} />
        </div>
      </div>
    </section>
  </main>

  <footer class="gl-footer">
    <div class="mx-auto flex max-w-5xl flex-col items-center gap-3 px-6 py-10 text-center text-xs" style="color: var(--hunt-muted);">
      <div class="flex items-center gap-2">
        <span class="gl-logo-mark" style="width: 1.5rem; height: 1.5rem;">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 19.5V5.2C4 4 5 3 6.3 3H18a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6.5a2.5 2.5 0 0 1 0-5H20" />
          </svg>
        </span>
        <span class="font-semibold" style="color: var(--hunt-fg);">GreenLeaf Notes</span>
      </div>
      <p>Internal beta build. Not for public distribution. &copy; 2026 GreenLeaf Notes.</p>
    </div>
  </footer>
</div>
