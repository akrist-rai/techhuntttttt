<script>
  import { HuntFlagForm } from "@techhunt/ui";
  import { PUBLIC_HUB_ORIGIN } from "$env/static/public";
  import CommitteeHeader from "$lib/CommitteeHeader.svelte";

  // Static directory copy for flavor — the actual data (and the bug)
  // live behind GET /api/clubs/:id/notes, not this table. Robotics (1),
  // Debate (2), and the unlisted Admin Ops (99) are the real, wired-up
  // clubs; the rest are here to make the directory look lived-in.
  const clubs = [
    { name: "Robotics Club", id: 1, meets: "Thu 4:30pm", budget: "$2,400", status: "Active" },
    { name: "Debate Society", id: 2, meets: "Tue 6:00pm", budget: "$1,150", status: "Active" },
    { name: "Chess Club", id: 3, meets: "Mon 5:00pm", budget: "$300", status: "Active" },
    { name: "Film Society", id: 4, meets: "Wed 7:00pm", budget: "$900", status: "Active" },
    { name: "Esports Guild", id: 5, meets: "Fri 5:30pm", budget: "$1,800", status: "Active" },
    { name: "Maker Space Collective", id: 6, meets: "Sat 11:00am", budget: "$3,200", status: "Active" },
    { name: "Photography Club", id: 7, meets: "—", budget: "$150", status: "Archived '25" },
  ];
  const adminOps = { name: "Admin Ops", id: 99, meets: "—", budget: "—", status: "Not listed publicly" };
</script>

<svelte:head>
  <title>Ridgeline Valley Tech Committee — Org Chart</title>
</svelte:head>

<CommitteeHeader chip="Org Chart" subtitle="committee-recognized clubs &amp; oversight" active="orgchart" />

<main class="mx-auto max-w-2xl px-6 py-10">
  <h2 class="text-xl font-bold">Every club reports somewhere</h2>
  <p class="mt-1 text-sm" style="color: var(--hunt-muted);">
    Committee-recognized clubs, meeting cadence, and current budget allocation.
  </p>

  <section class="mt-6 overflow-x-auto rounded-md border p-5" style="background: var(--hunt-panel); border-color: var(--hunt-border);">
    <h2 class="text-xs font-bold uppercase tracking-widest" style="color: var(--hunt-accent); font-family: var(--mono-c);">
      Directory
    </h2>

    <table class="mt-3 w-full min-w-[420px] border-collapse text-sm">
      <thead>
        <tr class="border-b text-left text-[10px] uppercase tracking-widest" style="border-color: var(--hunt-border); color: var(--hunt-muted); font-family: var(--mono-c);">
          <th class="py-1.5 font-normal">Club</th>
          <th class="py-1.5 text-right font-normal">ID</th>
          <th class="py-1.5 text-right font-normal">Meets</th>
          <th class="py-1.5 text-right font-normal">Budget</th>
          <th class="py-1.5 text-right font-normal">Status</th>
        </tr>
      </thead>
      <tbody>
        {#each clubs as c}
          <tr class="border-b" style="border-color: var(--hunt-border);">
            <td class="py-1.5">{c.name}</td>
            <td class="py-1.5 text-right" style="font-family: var(--mono-c);">{c.id}</td>
            <td class="py-1.5 text-right" style="color: var(--hunt-muted);">{c.meets}</td>
            <td class="py-1.5 text-right" style="font-family: var(--mono-c);">{c.budget}</td>
            <td class="py-1.5 text-right" style="color: var(--hunt-muted);">{c.status}</td>
          </tr>
        {/each}
        <tr class="opacity-50">
          <td class="py-1.5">{adminOps.name}</td>
          <td class="py-1.5 text-right" style="font-family: var(--mono-c);">{adminOps.id}</td>
          <td class="py-1.5 text-right" style="color: var(--hunt-muted);">{adminOps.meets}</td>
          <td class="py-1.5 text-right" style="font-family: var(--mono-c);">{adminOps.budget}</td>
          <td class="py-1.5 text-right" style="color: var(--hunt-muted);">{adminOps.status}</td>
        </tr>
      </tbody>
    </table>

    <p class="mt-4 text-sm leading-relaxed">
      <code>GET /api/clubs/:id/notes</code> with a bearer token returns a club's private notes —
      every editor's token works on every club, whether it's theirs or not. Nobody's re-checked
      ownership since the migration.
    </p>
  </section>

  <section class="mt-6">
    <HuntFlagForm slug="committee-orgchart" hubOrigin={PUBLIC_HUB_ORIGIN} />
  </section>
</main>

<footer class="pb-10 text-center text-xs" style="color: var(--hunt-muted);">
  Ridgeline Valley Tech Committee — est. 2011
</footer>
