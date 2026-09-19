<script>
  const year = new Date().getFullYear();

  const columns = [
    {
      title: 'Solutions',
      links: [
        { label: 'Cloud Migration', href: '/services' },
        { label: 'Digital Transformation', href: '/services' },
        { label: 'Managed IT Services', href: '/services' },
        { label: 'Cybersecurity & Compliance', href: '/services' }
      ]
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '/about' },
        { label: 'Leadership Team', href: '/about' },
        { label: 'Careers', href: '/contact' },
        { label: 'Contact Sales', href: '/contact' }
      ]
    },
    {
      title: 'Resources',
      links: [
        { label: 'Client Portal', href: '/' },
        { label: 'Case Studies', href: '/about' },
        { label: 'Support Center', href: '/contact' },
        { label: 'Documentation', href: '/services' }
      ]
    }
  ];
</script>

<footer class="border-t" style="background: var(--hunt-panel); border-color: var(--hunt-border);">
  <div class="mx-auto max-w-6xl px-6 py-14">
    <div class="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
      <div class="lg:col-span-2">
        <div class="flex items-center gap-2.5">
          <span
            class="flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold text-white"
            style="background: linear-gradient(135deg, var(--hunt-accent) 0%, var(--tc-accent-2) 100%);"
          >TC</span>
          <span class="text-base font-bold tracking-tight" style="color: var(--hunt-fg);">TechCorp Solutions</span>
        </div>
        <p class="mt-4 max-w-xs text-sm leading-relaxed" style="color: var(--hunt-muted);">
          Enterprise software and digital transformation consulting for organizations that can't afford
          downtime. Trusted by finance, healthcare, retail and manufacturing teams worldwide.
        </p>
      </div>

      {#each columns as column (column.title)}
        <div>
          <h3 class="text-xs font-bold tracking-widest uppercase" style="color: var(--hunt-muted);">{column.title}</h3>
          <ul class="mt-4 flex flex-col gap-2.5 text-sm">
            {#each column.links as link (link.label)}
              <li>
                <a href={link.href} class="transition-opacity hover:opacity-70" style="color: var(--hunt-fg);">
                  {link.label}
                </a>
              </li>
            {/each}
          </ul>
        </div>
      {/each}
    </div>

    <div
      class="mt-12 flex flex-col gap-3 border-t pt-6 text-xs sm:flex-row sm:items-center sm:justify-between"
      style="border-color: var(--hunt-border); color: var(--hunt-muted);"
    >
      <p>&copy; {year} TechCorp Solutions, Inc. All rights reserved.</p>
      <div class="flex gap-5">
        <span>Privacy Policy</span>
        <span>Terms of Service</span>
        <span>Security</span>
      </div>
    </div>
  </div>
</footer>
