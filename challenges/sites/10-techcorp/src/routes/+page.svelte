<script>
  import { HuntFlagForm } from "@techhunt/ui";
  import { PUBLIC_HUB_ORIGIN } from "$env/static/public";
  import Nav from "$lib/site/Nav.svelte";
  import Footer from "$lib/site/Footer.svelte";

  const stats = [
    { value: "2011", label: "Founded" },
    { value: "500+", label: "Enterprise clients" },
    { value: "38", label: "Countries served" },
    { value: "99.99%", label: "Platform uptime SLA" }
  ];

  const clients = [
    "Meridian Bank",
    "Alderton Logistics",
    "Vantage Retail Group",
    "Ferrous Manufacturing",
    "Solace Health Network",
    "Northbridge Insurance"
  ];

  const valueProps = [
    {
      title: "Enterprise-grade platform",
      body: "Built on a resilient, horizontally-scalable architecture engineered to meet the compliance and uptime bar of regulated industries."
    },
    {
      title: "Dedicated success team",
      body: "Every account is paired with a named delivery lead and a technical account manager, from kickoff through steady-state operations."
    },
    {
      title: "Proven methodology",
      body: "A repeatable, milestone-driven delivery framework refined across hundreds of enterprise engagements — not a one-size-fits-all rollout."
    }
  ];

  const services = [
    {
      icon: "☁️",
      title: "Cloud Migration & Infrastructure",
      body: "Move legacy workloads to a modern, cost-optimized cloud footprint with minimal disruption to the business.",
    },
    {
      icon: "🔄",
      title: "Digital Transformation Consulting",
      body: "Align technology investment with business strategy through a structured, outcomes-driven transformation roadmap.",
    },
    {
      icon: "🛠️",
      title: "Managed IT Services",
      body: "24/7 monitoring, patching, and incident response so your internal teams can focus on the roadmap, not the pager.",
    },
    {
      icon: "🛡️",
      title: "Cybersecurity & Compliance",
      body: "Reduce risk exposure and streamline audits with continuous compliance tooling mapped to SOC 2, ISO 27001, and HIPAA.",
    }
  ];
</script>

<svelte:head>
  <title>TechCorp Solutions - Enterprise Software & Digital Transformation</title>
</svelte:head>

<Nav />

<header
  class="px-6 py-20 text-center text-white sm:py-28"
  style="background: linear-gradient(135deg, var(--hunt-accent) 0%, var(--tc-accent-2) 100%);"
>
  <div class="mx-auto max-w-3xl">
    <p class="text-xs font-bold tracking-widest uppercase opacity-80">Enterprise Software &amp; Digital Transformation</p>
    <h1 class="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
      Enterprise software that scales with your ambition.
    </h1>
    <p class="mx-auto mt-5 max-w-xl text-base opacity-90 sm:text-lg">
      TechCorp Solutions partners with Fortune 500 organizations to modernize infrastructure,
      streamline operations, and unlock measurable value across the enterprise.
    </p>
    <div class="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
      <a
        href="/contact"
        class="rounded-md px-6 py-3 text-sm font-semibold shadow-sm transition hover:opacity-90"
        style="background: white; color: var(--tc-accent-2);"
      >Request a Demo</a>
      <a
        href="/services"
        class="rounded-md border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
      >Explore Services</a>
    </div>
  </div>
</header>

<section class="border-b px-6 py-10" style="background: var(--hunt-panel); border-color: var(--hunt-border);">
  <div class="mx-auto grid max-w-5xl grid-cols-2 gap-6 sm:grid-cols-4">
    {#each stats as stat (stat.label)}
      <div class="text-center">
        <p class="text-2xl font-bold sm:text-3xl" style="color: var(--hunt-accent);">{stat.value}</p>
        <p class="mt-1 text-xs tracking-wide uppercase" style="color: var(--hunt-muted);">{stat.label}</p>
      </div>
    {/each}
  </div>
</section>

<section class="px-6 py-12">
  <div class="mx-auto max-w-5xl">
    <p class="text-center text-xs font-bold tracking-widest uppercase" style="color: var(--hunt-muted);">
      Trusted by teams at
    </p>
    <div class="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
      {#each clients as client (client)}
        <span class="text-sm font-semibold" style="color: var(--hunt-muted);">{client}</span>
      {/each}
    </div>
  </div>
</section>

<main class="mx-auto max-w-5xl px-6 py-6">
  <section class="py-10">
    <div class="mx-auto max-w-2xl text-center">
      <h2 class="text-2xl font-bold sm:text-3xl" style="color: var(--hunt-fg);">Why enterprises choose TechCorp</h2>
      <p class="mt-3 text-sm sm:text-base" style="color: var(--hunt-muted);">
        A platform, a partnership, and a proven delivery model — built for organizations where
        mission-critical means mission-critical.
      </p>
    </div>
    <div class="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
      {#each valueProps as item (item.title)}
        <div
          class="rounded-lg border p-6"
          style="background: var(--hunt-panel); border-color: var(--hunt-border); box-shadow: var(--tc-shadow);"
        >
          <h3 class="font-bold" style="color: var(--hunt-fg);">{item.title}</h3>
          <p class="mt-2 text-sm leading-relaxed" style="color: var(--hunt-muted);">{item.body}</p>
        </div>
      {/each}
    </div>
  </section>

  <section class="py-10">
    <div class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h2 class="text-2xl font-bold sm:text-3xl" style="color: var(--hunt-fg);">Solutions built for scale</h2>
        <p class="mt-2 text-sm sm:text-base" style="color: var(--hunt-muted);">
          A full-stack portfolio of enterprise offerings, delivered end-to-end.
        </p>
      </div>
      <a href="/services" class="text-sm font-semibold" style="color: var(--hunt-accent);">View all services →</a>
    </div>
    <div class="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
      {#each services as service (service.title)}
        <a
          href="/services"
          class="rounded-lg border p-6 transition hover:-translate-y-0.5"
          style="background: var(--hunt-panel); border-color: var(--hunt-border); box-shadow: var(--tc-shadow);"
        >
          <span class="text-2xl">{service.icon}</span>
          <h3 class="mt-3 font-bold" style="color: var(--hunt-fg);">{service.title}</h3>
          <p class="mt-2 text-sm leading-relaxed" style="color: var(--hunt-muted);">{service.body}</p>
        </a>
      {/each}
    </div>
  </section>

  <section class="py-10">
    <blockquote
      class="mx-auto max-w-2xl rounded-lg border-l-4 p-8 text-center"
      style="background: var(--hunt-panel); border-color: var(--hunt-accent); box-shadow: var(--tc-shadow);"
    >
      <p class="text-lg leading-relaxed font-medium" style="color: var(--hunt-fg);">
        "TechCorp didn't just migrate our infrastructure — they re-platformed how our entire
        organization thinks about delivery velocity. The engagement paid for itself within two quarters."
      </p>
      <footer class="mt-4 text-sm" style="color: var(--hunt-muted);">
        — VP of Engineering, Meridian Bank
      </footer>
    </blockquote>
  </section>

  <section
    class="my-10 rounded-lg px-6 py-12 text-center text-white"
    style="background: linear-gradient(135deg, var(--hunt-accent) 0%, var(--tc-accent-2) 100%);"
  >
    <h2 class="text-2xl font-bold sm:text-3xl">Ready to modernize your stack?</h2>
    <p class="mx-auto mt-3 max-w-md text-sm opacity-90 sm:text-base">
      Talk to our solutions team about a rollout plan tailored to your environment.
    </p>
    <a
      href="/contact"
      class="mt-6 inline-block rounded-md bg-white px-6 py-3 text-sm font-semibold transition hover:opacity-90"
      style="color: var(--tc-accent-2);"
    >Talk to Sales</a>
  </section>

  <section class="py-10" id="portal">
    <div class="mx-auto max-w-md">
      <h3 class="text-center text-xs font-bold tracking-widest uppercase" style="color: var(--hunt-muted);">
        Client Portal
      </h3>
      <div class="mt-3">
        <HuntFlagForm slug="techcorp" hubOrigin={PUBLIC_HUB_ORIGIN} />
      </div>
    </div>
  </section>
</main>

<Footer />
