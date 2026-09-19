<script>
  import Nav from "$lib/site/Nav.svelte";
  import Footer from "$lib/site/Footer.svelte";
  import PageHeader from "$lib/site/PageHeader.svelte";

  const services = [
    {
      icon: "☁️",
      title: "Cloud Migration & Infrastructure",
      body: "End-to-end migration from legacy data centers to a modern, cost-optimized cloud footprint — with minimal disruption to production workloads.",
      capabilities: [
        "Workload assessment & migration planning",
        "Multi-cloud and hybrid architecture design",
        "Infrastructure-as-code standardization",
        "Post-migration cost optimization"
      ]
    },
    {
      icon: "🔄",
      title: "Digital Transformation Consulting",
      body: "Align technology investment with business strategy through a structured, outcomes-driven transformation roadmap built around your operating model.",
      capabilities: [
        "Current-state technology assessment",
        "Transformation roadmap & business case",
        "Change management & stakeholder alignment",
        "Executive steering committee reporting"
      ]
    },
    {
      icon: "🛠️",
      title: "Managed IT Services",
      body: "24/7 monitoring, patching, and incident response backed by a dedicated operations team, so internal staff can focus on strategic work.",
      capabilities: [
        "Round-the-clock infrastructure monitoring",
        "Patch management & change control",
        "Tiered incident response with defined SLAs",
        "Monthly operational reporting"
      ]
    },
    {
      icon: "🛡️",
      title: "Cybersecurity & Compliance",
      body: "Reduce risk exposure and streamline audits with continuous compliance tooling mapped to the frameworks your industry actually requires.",
      capabilities: [
        "SOC 2, ISO 27001 & HIPAA readiness",
        "Continuous vulnerability management",
        "Identity & access governance",
        "Audit evidence automation"
      ]
    },
    {
      icon: "📊",
      title: "Data & Analytics Platform",
      body: "Consolidate fragmented data sources into a governed platform that turns operational data into decisions leadership can act on.",
      capabilities: [
        "Data warehouse & lakehouse implementation",
        "ETL/ELT pipeline modernization",
        "Self-service BI enablement",
        "Data governance & lineage tracking"
      ]
    },
    {
      icon: "🔗",
      title: "Enterprise Application Integration",
      body: "Connect ERP, CRM, and line-of-business systems through a resilient integration layer instead of another generation of point-to-point scripts.",
      capabilities: [
        "API strategy & integration architecture",
        "Legacy system connectivity",
        "Event-driven integration patterns",
        "Integration monitoring & observability"
      ]
    }
  ];

  const process = [
    { step: "01", title: "Discover", body: "Assess current-state architecture, constraints, and business priorities with key stakeholders." },
    { step: "02", title: "Design", body: "Build a target-state roadmap and delivery plan tailored to your risk tolerance and timeline." },
    { step: "03", title: "Deploy", body: "Execute in milestone-based phases with continuous validation against agreed success criteria." },
    { step: "04", title: "Optimize", body: "Tune, monitor, and iterate post-launch through our managed services and success teams." }
  ];
</script>

<svelte:head>
  <title>Services - TechCorp Solutions</title>
</svelte:head>

<Nav />

<PageHeader
  eyebrow="Services"
  title="A full-stack portfolio of enterprise offerings."
  subtitle="From cloud migration to managed operations, every engagement is delivered through the same standardized, outcomes-driven methodology."
/>

<main class="mx-auto max-w-5xl px-6 py-14">
  <section class="grid grid-cols-1 gap-6 sm:grid-cols-2">
    {#each services as service (service.title)}
      <div
        class="rounded-lg border p-6"
        style="background: var(--hunt-panel); border-color: var(--hunt-border); box-shadow: var(--tc-shadow);"
      >
        <span class="text-2xl">{service.icon}</span>
        <h2 class="mt-3 text-lg font-bold" style="color: var(--hunt-fg);">{service.title}</h2>
        <p class="mt-2 text-sm leading-relaxed" style="color: var(--hunt-muted);">{service.body}</p>
        <ul class="mt-4 flex flex-col gap-1.5 text-sm">
          {#each service.capabilities as capability (capability)}
            <li class="flex items-start gap-2" style="color: var(--hunt-fg);">
              <span style="color: var(--hunt-success);">✓</span>
              <span>{capability}</span>
            </li>
          {/each}
        </ul>
        <a href="/contact" class="mt-5 inline-block text-sm font-semibold" style="color: var(--hunt-accent);">
          Talk to a specialist →
        </a>
      </div>
    {/each}
  </section>

  <section class="mt-20">
    <div class="mx-auto max-w-2xl text-center">
      <h2 class="text-2xl font-bold sm:text-3xl" style="color: var(--hunt-fg);">Our delivery methodology</h2>
      <p class="mt-3 text-sm sm:text-base" style="color: var(--hunt-muted);">
        Every engagement — regardless of scope — follows the same four-phase framework, refined
        across hundreds of enterprise rollouts.
      </p>
    </div>
    <div class="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-4">
      {#each process as item (item.step)}
        <div
          class="rounded-lg border p-6"
          style="background: var(--hunt-panel); border-color: var(--hunt-border); box-shadow: var(--tc-shadow);"
        >
          <span class="text-xs font-bold" style="color: var(--hunt-accent);">{item.step}</span>
          <h3 class="mt-2 font-bold" style="color: var(--hunt-fg);">{item.title}</h3>
          <p class="mt-2 text-sm leading-relaxed" style="color: var(--hunt-muted);">{item.body}</p>
        </div>
      {/each}
    </div>
  </section>

  <section
    class="mt-20 rounded-lg px-6 py-12 text-center text-white"
    style="background: linear-gradient(135deg, var(--hunt-accent) 0%, var(--tc-accent-2) 100%);"
  >
    <h2 class="text-2xl font-bold sm:text-3xl">Not sure where to start?</h2>
    <p class="mx-auto mt-3 max-w-md text-sm opacity-90 sm:text-base">
      Our solutions team can help scope the right engagement for your environment and timeline.
    </p>
    <a
      href="/contact"
      class="mt-6 inline-block rounded-md bg-white px-6 py-3 text-sm font-semibold transition hover:opacity-90"
      style="color: var(--tc-accent-2);"
    >Request a Consultation</a>
  </section>
</main>

<Footer />
