<script lang="ts">
  import '../app.css'
  import { onMount } from 'svelte'
  import { page } from '$app/state'
  import { afterNavigate } from '$app/navigation'
  import { docs, products } from '#lib/docs'
  import Search from '#lib/Search.svelte'

  let { children } = $props()
  const path = $derived(page.url.pathname)
  const home = $derived(path === '/')
  let menu = $state(false)
  let menuTrigger: HTMLButtonElement
  let bar: HTMLDivElement
  afterNavigate(() => { menu = false })
  function trackSize(target: HTMLElement, measure: () => void) {
    let observer: ResizeObserver | undefined
    try {
      if (typeof ResizeObserver === 'function') {
        observer = new ResizeObserver(measure)
        if (typeof observer.disconnect === 'function') observer.observe(target)
      }
    } catch { /* Window resize still updates the layout. */ }
    window.addEventListener('resize', measure)
    measure()
    return () => {
      observer?.disconnect?.()
      window.removeEventListener('resize', measure)
    }
  }

  onMount(() => {
    const measure = () => {
      document.documentElement.style.setProperty('--ui-header-height', `${bar.clientHeight + 1}px`)
      if (!menuTrigger.getClientRects().length) menu = false
    }
    const stop = trackSize(bar, measure)
    return () => {
      document.documentElement.style.removeProperty('--ui-header-height')
      stop()
    }
  })

  // Reveal the current page locally when the menu opens or the rail becomes visible.
  function revealCurrent(link: HTMLAnchorElement) {
    const panel = link.closest<HTMLElement>('aside, #sections-menu')
    if (!panel) return
    const reveal = () => {
      if (!panel.clientHeight) return
      const focused = panel.querySelector<HTMLElement>('a:focus') ?? link
      const bounds = panel.getBoundingClientRect()
      const rect = focused.getBoundingClientRect()
      if (rect.top < bounds.top + 4) panel.scrollTop += rect.top - bounds.top - 4
      else if (rect.bottom > bounds.bottom - 4) panel.scrollTop += rect.bottom - bounds.bottom + 4
    }
    return trackSize(panel, reveal)
  }

  function closeOutside(event: Event) {
    if (!menu || !(event.target instanceof Node)) return
    if (!menuTrigger.contains(event.target) && !document.getElementById('sections-menu')?.contains(event.target))
      menu = false
  }

  function closeMenu(event: KeyboardEvent) {
    if (!menu || event.defaultPrevented || event.isComposing || event.keyCode === 229 ||
        event.key !== 'Escape' || document.querySelector('dialog[open]')) return
    menu = false
    menuTrigger.focus({ preventScroll: true })
  }

  const sections = $derived([
    {
      title: 'Sections',
      items: [
        { href: '/docs', title: 'Introduction' },
        { href: '/docs/components', title: 'Components' },
        ...products.map((item) => ({ href: item.href, title: item.title })),
      ],
    },
    {
      title: 'Components',
      items: docs.map((item) => ({ href: `/docs/${item.slug}`, title: item.title })),
    },
  ])

  const links = [
    { href: '/docs', title: 'Docs' },
    { href: '/docs/components', title: 'Components' },
    ...products,
  ]

  function current(href: string) {
    return path === href
  }

  function navCurrent(href: string) {
    if (href === '/docs/components') return path.startsWith('/docs/')
    return path === href
  }
</script>

<svelte:window onkeydown={closeMenu} onpointerdown={closeOutside} onfocusin={closeOutside} />

<svelte:head>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
</svelte:head>

{#snippet sectionLinks()}
  {#each sections as section (section.title)}
    <p class="mt-6 px-2 text-xs text-muted-foreground first:mt-0">{section.title}</p>
    <ul class="mt-2 space-y-0.5">
      {#each section.items as item (item.href)}
        <li>
          <a
            href={item.href}
            {@attach current(item.href) ? revealCurrent : undefined}
            aria-current={current(item.href) ? 'page' : undefined}
            onclick={(event) => {
              if (!event.defaultPrevented && !event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey)
                menu = false
            }}
            class="block rounded-md px-2 py-3 text-sm lg:pointer-fine:py-1.5 any-pointer-coarse:min-h-11 {current(item.href)
              ? 'bg-muted font-medium text-fg'
              : 'text-muted-foreground hover:bg-muted/70 hover:text-fg'}"
          >
            {item.title}
          </a>
        </li>
      {/each}
    </ul>
  {/each}
{/snippet}

<div class="registry min-h-[var(--ui-height)] bg-background text-fg">
  <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-30 focus:rounded-md focus:bg-background focus:p-3">Skip to content</a>
  <header class="sticky top-0 z-20 border-b border-line bg-background">
    <div bind:this={bar} class="mx-auto flex min-h-14 max-w-7xl flex-wrap items-center gap-x-2 gap-y-1 px-3 py-1 sm:gap-x-6 sm:px-6">
      <a href="/" class="inline-flex shrink-0 items-center text-sm font-medium tracking-tight any-pointer-coarse:min-h-11">Paysum UI</a>
      <nav aria-label="Sections" class="hidden flex-wrap items-center gap-x-5 gap-y-1 text-sm lg:flex">
        {#each links as item (item.href)}
          <a href={item.href} aria-current={current(item.href) ? 'page' : undefined} class="inline-flex items-center any-pointer-coarse:min-h-11 {navCurrent(item.href) ? 'text-fg' : 'text-muted-foreground hover:text-fg'}">
            {item.title}
          </a>
        {/each}
      </nav>
      <div class="ml-auto flex min-w-0 flex-wrap items-center gap-1 sm:gap-2">
        <Search />
        <a
          href="https://github.com/Paysum/ui"
          class="inline-flex min-h-11 items-center rounded-full px-2 text-sm sm:px-3 text-muted-foreground hover:bg-muted hover:text-fg"
        >
          GitHub
        </a>
        <button
          bind:this={menuTrigger}
          type="button"
          class="inline-flex min-h-11 items-center rounded-full px-2 text-sm sm:px-3 lg:hidden"
          aria-expanded={menu}
          aria-controls={menu ? 'sections-menu' : undefined}
          onclick={() => (menu = !menu)}
        >
          Menu
        </button>
      </div>
    </div>
    {#if menu}
      <nav id="sections-menu" aria-label="Sections" class="absolute inset-x-0 top-full max-h-[calc(var(--ui-height)-var(--ui-header-height))] overflow-y-auto overscroll-contain border-y border-line bg-background px-4 py-3 shadow-lg lg:hidden">
        {@render sectionLinks()}
      </nav>
    {/if}
  </header>

  {#if home}
    <main id="main" tabindex="-1">{@render children()}</main>
  {:else}
    <div class="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-[220px_minmax(0,1fr)]">
      <aside class="sticky top-[var(--ui-header-height)] hidden h-[calc(var(--ui-height)-var(--ui-header-height))] overflow-y-auto border-r border-line px-4 py-6 lg:block">
        {@render sectionLinks()}
      </aside>
      <main id="main" tabindex="-1" class="min-w-0 px-4 py-6 sm:px-6 sm:py-10 lg:px-12">{@render children()}</main>
    </div>
  {/if}
</div>

<style>
  .registry { --ui-height: 100vh; }
  @supports (height: 100dvh) {
    .registry { --ui-height: 100dvh; }
  }
</style>
