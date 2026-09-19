<script>
  import Nav from "$lib/site/Nav.svelte";
  import Footer from "$lib/site/Footer.svelte";
  import PageHeader from "$lib/site/PageHeader.svelte";

  const offices = [
    {
      city: "Austin, TX",
      tag: "Global Headquarters",
      address: "480 Congress Ave, Suite 1200, Austin, TX 78701",
      phone: "+1 (512) 555-0148",
      email: "hq@techcorp-solutions.example"
    },
    {
      city: "London, UK",
      tag: "EMEA Delivery Center",
      address: "1 Canada Square, Canary Wharf, London E14 5AB",
      phone: "+44 20 7946 0958",
      email: "emea@techcorp-solutions.example"
    },
    {
      city: "Singapore",
      tag: "APAC Delivery Center",
      address: "9 Raffles Place, #23-01 Republic Plaza, Singapore 048619",
      phone: "+65 6592 0147",
      email: "apac@techcorp-solutions.example"
    },
    {
      city: "Toronto, ON",
      tag: "North America East",
      address: "100 King St W, Suite 3400, Toronto, ON M5X 1A9",
      phone: "+1 (416) 555-0172",
      email: "canada@techcorp-solutions.example"
    }
  ];

  let name = $state("");
  let email = $state("");
  let company = $state("");
  let message = $state("");
  let submitted = $state(false);

  function handleSubmit(event) {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    submitted = true;
  }
</script>

<svelte:head>
  <title>Contact TechCorp Solutions</title>
</svelte:head>

<Nav />

<PageHeader
  eyebrow="Contact"
  title="Let's talk about your environment."
  subtitle="Whether you're scoping a migration or just comparing vendors, our solutions team responds to every enterprise inquiry within one business day."
/>

<main class="mx-auto max-w-5xl px-6 py-14">
  <section class="grid grid-cols-1 gap-10 lg:grid-cols-5">
    <div
      class="rounded-lg border p-8 lg:col-span-3"
      style="background: var(--hunt-panel); border-color: var(--hunt-border); box-shadow: var(--tc-shadow);"
    >
      <h2 class="text-xl font-bold" style="color: var(--hunt-fg);">Request a consultation</h2>
      <p class="mt-2 text-sm" style="color: var(--hunt-muted);">
        Tell us a bit about your organization and what you're looking to solve.
      </p>

      {#if submitted}
        <div
          class="mt-6 rounded-md border p-4 text-sm"
          style="background: var(--hunt-input-bg); border-color: var(--hunt-success); color: var(--hunt-success);"
        >
          Thanks, {name.split(" ")[0] || "there"} — your message has been routed to our solutions
          team. Expect a reply within one business day.
        </div>
      {:else}
        <form class="mt-6 flex flex-col gap-4" onsubmit={handleSubmit}>
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label class="flex flex-col gap-1.5 text-sm font-medium" style="color: var(--hunt-fg);">
              Full name
              <input
                type="text"
                bind:value={name}
                required
                placeholder="Jordan Ellis"
                class="rounded-md border px-3 py-2 text-sm outline-none"
                style="background: var(--hunt-input-bg); border-color: var(--hunt-border); color: var(--hunt-fg);"
              />
            </label>
            <label class="flex flex-col gap-1.5 text-sm font-medium" style="color: var(--hunt-fg);">
              Work email
              <input
                type="email"
                bind:value={email}
                required
                placeholder="jordan@company.com"
                class="rounded-md border px-3 py-2 text-sm outline-none"
                style="background: var(--hunt-input-bg); border-color: var(--hunt-border); color: var(--hunt-fg);"
              />
            </label>
          </div>
          <label class="flex flex-col gap-1.5 text-sm font-medium" style="color: var(--hunt-fg);">
            Company
            <input
              type="text"
              bind:value={company}
              placeholder="Acme Corporation"
              class="rounded-md border px-3 py-2 text-sm outline-none"
              style="background: var(--hunt-input-bg); border-color: var(--hunt-border); color: var(--hunt-fg);"
            />
          </label>
          <label class="flex flex-col gap-1.5 text-sm font-medium" style="color: var(--hunt-fg);">
            How can we help?
            <textarea
              bind:value={message}
              required
              rows="4"
              placeholder="We're evaluating vendors for a cloud migration planned for next quarter…"
              class="resize-none rounded-md border px-3 py-2 text-sm outline-none"
              style="background: var(--hunt-input-bg); border-color: var(--hunt-border); color: var(--hunt-fg);"
            ></textarea>
          </label>
          <button
            type="submit"
            class="mt-2 self-start rounded-md px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
            style="background: var(--hunt-accent);"
          >Send Message</button>
        </form>
      {/if}
    </div>

    <div class="lg:col-span-2">
      <div
        class="rounded-lg border p-6"
        style="background: var(--hunt-panel); border-color: var(--hunt-border); box-shadow: var(--tc-shadow);"
      >
        <h3 class="text-xs font-bold tracking-widest uppercase" style="color: var(--hunt-muted);">Sales Inquiries</h3>
        <p class="mt-2 text-sm" style="color: var(--hunt-fg);">sales@techcorp-solutions.example</p>
        <p class="mt-1 text-sm" style="color: var(--hunt-fg);">+1 (512) 555-0148</p>

        <h3 class="mt-6 text-xs font-bold tracking-widest uppercase" style="color: var(--hunt-muted);">Support</h3>
        <p class="mt-2 text-sm" style="color: var(--hunt-fg);">support@techcorp-solutions.example</p>
        <p class="mt-1 text-sm" style="color: var(--hunt-fg);">Available 24/7 for managed services clients</p>
      </div>
    </div>
  </section>

  <section class="mt-20">
    <h2 class="text-center text-2xl font-bold" style="color: var(--hunt-fg);">Our offices</h2>
    <p class="mx-auto mt-3 max-w-xl text-center text-sm" style="color: var(--hunt-muted);">
      Regional delivery centers positioned to support enterprise engagements across time zones.
    </p>
    <div class="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {#each offices as office (office.city)}
        <div
          class="rounded-lg border p-6"
          style="background: var(--hunt-panel); border-color: var(--hunt-border); box-shadow: var(--tc-shadow);"
        >
          <p class="text-xs font-bold tracking-widest uppercase" style="color: var(--hunt-accent);">{office.tag}</p>
          <h3 class="mt-2 font-bold" style="color: var(--hunt-fg);">{office.city}</h3>
          <p class="mt-3 text-sm leading-relaxed" style="color: var(--hunt-muted);">{office.address}</p>
          <p class="mt-3 text-sm" style="color: var(--hunt-fg);">{office.phone}</p>
          <p class="mt-1 text-sm" style="color: var(--hunt-fg);">{office.email}</p>
        </div>
      {/each}
    </div>
  </section>
</main>

<Footer />
