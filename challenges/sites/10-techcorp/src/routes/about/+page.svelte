<script>
  import Nav from "$lib/site/Nav.svelte";
  import Footer from "$lib/site/Footer.svelte";
  import PageHeader from "$lib/site/PageHeader.svelte";

  const stats = [
    { value: "2011", label: "Founded in Austin, TX" },
    { value: "1,400+", label: "Employees worldwide" },
    { value: "38", label: "Countries with active clients" },
    { value: "500+", label: "Enterprise engagements delivered" }
  ];

  const values = [
    {
      title: "Innovation",
      body: "We invest continuously in our platform roadmap so clients are never left maintaining yesterday's architecture."
    },
    {
      title: "Integrity",
      body: "Transparent scoping, transparent pricing, transparent status reporting — no surprises at the steering committee."
    },
    {
      title: "Impact",
      body: "Every engagement is measured against agreed business outcomes, not just technical delivery milestones."
    }
  ];

  const leadership = [
    {
      initials: "MR",
      name: "Marcus Reyes",
      title: "Chief Executive Officer",
      bio: "Marcus has spent two decades scaling enterprise software go-to-market motions, previously leading global sales at a Fortune 100 infrastructure vendor."
    },
    {
      initials: "SC",
      name: "Priya Chandrasekaran",
      title: "Chief Technology Officer",
      bio: "Priya oversees the platform and delivery architecture, with a background in distributed systems and regulated-industry cloud migrations."
    },
    {
      initials: "DO",
      name: "Daniel Okafor",
      title: "Chief Operating Officer",
      bio: "Daniel runs global delivery operations, ensuring every engagement follows TechCorp's standardized methodology from kickoff to handover."
    },
    {
      initials: "LB",
      name: "Laura Bennett",
      title: "Chief Revenue Officer",
      bio: "Laura leads client success and account growth, partnering with enterprise buyers to align roadmap investment with measurable ROI."
    }
  ];

  const timeline = [
    { year: "2011", body: "Founded as a boutique infrastructure consultancy serving mid-market financial services clients." },
    { year: "2015", body: "Launched the TechCorp managed services platform, expanding into 24/7 operations support." },
    { year: "2019", body: "Opened delivery centers in London and Singapore to support global enterprise rollouts." },
    { year: "2023", body: "Crossed 500 enterprise engagements delivered across finance, healthcare, retail, and manufacturing." }
  ];
</script>

<svelte:head>
  <title>About TechCorp Solutions</title>
</svelte:head>

<Nav />

<PageHeader
  eyebrow="About Us"
  title="A delivery partner built for the enterprise."
  subtitle="For over a decade, TechCorp Solutions has helped large, complex organizations modernize their technology estate without disrupting the business that depends on it."
/>

<main class="mx-auto max-w-5xl px-6 py-14">
  <section class="grid grid-cols-1 gap-10 sm:grid-cols-2">
    <div>
      <h2 class="text-2xl font-bold" style="color: var(--hunt-fg);">Our story</h2>
      <p class="mt-4 text-sm leading-relaxed" style="color: var(--hunt-muted);">
        TechCorp Solutions was founded in 2011 on a simple premise: enterprise technology
        transformation shouldn't require enterprises to choose between speed and stability.
        What began as a small infrastructure consultancy has grown into a full-service
        digital transformation partner trusted by finance, healthcare, retail, and manufacturing
        organizations around the world.
      </p>
      <p class="mt-4 text-sm leading-relaxed" style="color: var(--hunt-muted);">
        Today, our teams support mission-critical environments across 38 countries, combining
        a standardized delivery methodology with the flexibility to meet clients where their
        architecture — and their organization — actually is.
      </p>
    </div>
    <div class="grid grid-cols-2 gap-4">
      {#each stats as stat (stat.label)}
        <div
          class="rounded-lg border p-5"
          style="background: var(--hunt-panel); border-color: var(--hunt-border); box-shadow: var(--tc-shadow);"
        >
          <p class="text-2xl font-bold" style="color: var(--hunt-accent);">{stat.value}</p>
          <p class="mt-1 text-xs leading-snug" style="color: var(--hunt-muted);">{stat.label}</p>
        </div>
      {/each}
    </div>
  </section>

  <section class="mt-20">
    <h2 class="text-center text-2xl font-bold" style="color: var(--hunt-fg);">What drives us</h2>
    <div class="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
      {#each values as value (value.title)}
        <div
          class="rounded-lg border-t-4 p-6"
          style="background: var(--hunt-panel); border-color: var(--hunt-accent); box-shadow: var(--tc-shadow);"
        >
          <h3 class="font-bold" style="color: var(--hunt-fg);">{value.title}</h3>
          <p class="mt-2 text-sm leading-relaxed" style="color: var(--hunt-muted);">{value.body}</p>
        </div>
      {/each}
    </div>
  </section>

  <section class="mt-20">
    <h2 class="text-center text-2xl font-bold" style="color: var(--hunt-fg);">Milestones</h2>
    <div class="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-4">
      {#each timeline as item (item.year)}
        <div class="border-l-2 pl-4" style="border-color: var(--hunt-border);">
          <p class="text-lg font-bold" style="color: var(--hunt-accent);">{item.year}</p>
          <p class="mt-1 text-sm leading-relaxed" style="color: var(--hunt-muted);">{item.body}</p>
        </div>
      {/each}
    </div>
  </section>

  <section class="mt-20">
    <h2 class="text-center text-2xl font-bold" style="color: var(--hunt-fg);">Leadership team</h2>
    <p class="mx-auto mt-3 max-w-xl text-center text-sm" style="color: var(--hunt-muted);">
      A leadership team with deep experience running enterprise technology and delivery
      organizations at global scale.
    </p>
    <div class="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {#each leadership as person (person.name)}
        <div
          class="rounded-lg border p-6 text-center"
          style="background: var(--hunt-panel); border-color: var(--hunt-border); box-shadow: var(--tc-shadow);"
        >
          <div
            class="mx-auto flex h-14 w-14 items-center justify-center rounded-full text-sm font-bold text-white"
            style="background: linear-gradient(135deg, var(--hunt-accent) 0%, var(--tc-accent-2) 100%);"
          >{person.initials}</div>
          <h3 class="mt-4 font-bold" style="color: var(--hunt-fg);">{person.name}</h3>
          <p class="text-xs font-semibold tracking-wide uppercase" style="color: var(--hunt-accent);">{person.title}</p>
          <p class="mt-3 text-sm leading-relaxed" style="color: var(--hunt-muted);">{person.bio}</p>
        </div>
      {/each}
    </div>
  </section>
</main>

<Footer />
