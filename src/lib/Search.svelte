<script lang="ts">
  import { onMount } from 'svelte'
  import { afterNavigate } from '$app/navigation'
  import { docs, products } from './docs'

  import SearchIcon from '@lucide/svelte/icons/search'

  let trigger: HTMLButtonElement
  let dialog: HTMLDialogElement
  let startedOutside = false
  let query = $state('')
  let field = $state<HTMLInputElement | null>(null)

  const pages = [
    { href: '/docs', title: 'Introduction', group: 'Docs' },
    { href: '/docs/components', title: 'Components', group: 'Docs' },
    ...docs.map((item) => ({ href: `/docs/${item.slug}`, title: item.title, group: 'Components' })),
    ...products.map((item) => ({ href: item.href, title: item.title, group: 'Product' })),
  ]

  const results = $derived(
    pages.filter((item) => item.title.toLowerCase().includes(query.trim().toLowerCase())),
  )

  function sizeDialog() {
    if (!dialog?.open) return
    const viewport = window.visualViewport
    if (viewport && viewport.height > 0 && Math.abs((viewport.scale ?? 1) - 1) < 0.01) {
      dialog.style.setProperty('--search-height', viewport.height + 'px')
      dialog.style.setProperty('--search-top', Math.max(0, viewport.offsetTop || 0) + 'px')
    } else {
      dialog.style.removeProperty('--search-height')
      dialog.style.removeProperty('--search-top')
    }
  }

  onMount(() => {
    const viewport = window.visualViewport
    // Keep the backdrop in place through pointerup so the click cannot reach the page.
    const panel = dialog
    function dismiss(event: MouseEvent) {
      if (startedOutside && outside(event)) panel.close()
      startedOutside = false
    }
    panel.addEventListener('click', dismiss)
    viewport?.addEventListener?.('resize', sizeDialog)
    viewport?.addEventListener?.('scroll', sizeDialog)
    window.addEventListener('resize', sizeDialog)
    return () => {
      panel.removeEventListener('click', dismiss)
      viewport?.removeEventListener?.('resize', sizeDialog)
      viewport?.removeEventListener?.('scroll', sizeDialog)
      window.removeEventListener('resize', sizeDialog)
    }
  })

  afterNavigate(() => { if (dialog?.open) dialog.close() })

  function show() {
    if (!dialog?.open && document.querySelector('dialog[open]')) return
    if (typeof dialog?.showModal === 'function' && typeof dialog.close === 'function' && !dialog.open) {
      if (document.activeElement === document.body) trigger.focus({ preventScroll: true })
      try { dialog.showModal() } catch { /* Use the component index below. */ }
    }
    if (!dialog?.open) {
      window.location.assign('/docs/components')
      return
    }
    startedOutside = false
    sizeDialog()
    dialog.scrollTop = 0
    field?.focus({ preventScroll: true })
  }

  function outside(event: MouseEvent) {
    if (event.target !== dialog) return false
    const rect = dialog.getBoundingClientRect()
    return event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom
  }

  function onKey(event: KeyboardEvent) {
    if (event.defaultPrevented || event.isComposing || event.keyCode === 229) return
    if (!event.altKey && !event.shiftKey && (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      if (!dialog?.open && document.querySelector('dialog[open]')) return
      event.preventDefault()
      if (!event.repeat) show()
      return
    }
    if (!dialog?.open || event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key === 'Tab') {
      // The final control is the close button when there are no results.
      const last = dialog.querySelector<HTMLElement>('li:last-child a') ?? dialog.querySelector('button')
      if (event.shiftKey && document.activeElement === field) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        field?.focus()
      }
      return
    }
    if (event.shiftKey) return
    const links = Array.from(dialog.querySelectorAll<HTMLAnchorElement>('li a'))
    const index = links.findIndex((link) => event.target === link)
    if (!links.length || (event.target !== field && index < 0)) return
    if (event.key === 'Enter' && !event.repeat && event.target === field) {
      event.preventDefault()
      links[0].click()
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const next = index + (event.key === 'ArrowDown' ? 1 : -1)
      if (next === -1 || next === links.length) field?.focus()
      else (next < 0 ? links[links.length - 1] : links[next]).focus()
    }
  }
</script>

<svelte:window onkeydown={onKey} />

<button
  bind:this={trigger}
  type="button"
  class="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full bg-muted text-sm text-muted-foreground lg:pointer-fine:min-h-8 lg:any-pointer-coarse:min-h-11 lg:px-3"
  aria-label="Search documentation"
  aria-haspopup="dialog"
  aria-keyshortcuts="Control+k Meta+k"
  onclick={() => {
    trigger.focus({ preventScroll: true })
    show()
  }}
>
  <SearchIcon class="size-4 lg:hidden" aria-hidden="true" />
  <span class="hidden lg:inline">Search</span>
  <kbd aria-hidden="true" class="hidden rounded lg:inline border border-line bg-background px-1.5 font-sans text-[11px] text-muted-foreground">Ctrl / ⌘ K</kbd>
</button>

<dialog
  bind:this={dialog}
  aria-label="Search documentation"
  class="fixed inset-x-0 bottom-auto mx-auto my-0 w-[calc(100%-2rem)] max-w-lg overflow-auto overscroll-contain rounded-xl border border-line bg-background text-fg shadow-xl backdrop:bg-fg/20"
  onpointerdown={(event) => (startedOutside = event.isPrimary && event.button === 0 && outside(event))}
  onpointercancel={() => (startedOutside = false)}
>
  <div class="results">
    <div class="search-bar flex items-center border-b border-line bg-background">
      <input
        bind:this={field}
        bind:value={query}
        oninput={() => (dialog.scrollTop = 0)}
        class="h-12 min-w-0 flex-1 bg-transparent px-3 text-base placeholder:text-muted-foreground focus-visible:-outline-offset-2"
        aria-label="Search components"
        placeholder="Search components"
      />
      <button type="button" aria-label="Close search" class="min-h-11 shrink-0 px-3 text-sm focus-visible:-outline-offset-2" onclick={() => dialog.close()}>Close</button>
    </div>
    <span role="status" class="sr-only">{results.length} results</span>
    <ul class="p-2">
        {#each results as item (item.href)}
          <li>
            <a
              href={item.href}
              class="flex min-h-11 flex-wrap items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm [overflow-wrap:anywhere] hover:bg-muted"
              onclick={(event) => {
                if (!event.defaultPrevented && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey)
                  dialog.close()
              }}
            >
              {item.title}
              <span class="text-xs text-muted-foreground">{item.group}</span>
            </a>
          </li>
        {:else}
          <li class="px-3 py-6 text-center text-sm text-muted-foreground">No matches.</li>
        {/each}
    </ul>
  </div>
</dialog>

<style>
  dialog:not([open]) { display: none; }
  dialog {
    --height: var(--search-height, 100vh);
    --gap: min(5rem, var(--height) * 0.12);
    top: calc(var(--search-top, 0px) + var(--gap));
    --available: calc(var(--height) - 2 * var(--gap));
    max-height: min(23rem + 3px, var(--available));
    scroll-padding-top: clamp(0px, var(--available) - 4rem, 3.25rem);
  }
  @supports (height: 100dvh) {
    dialog { --height: var(--search-height, 100dvh); }
  }
  .search-bar {
    position: sticky;
    /* Yield the header space if the keyboard would cover the last result. */
    top: min(0px, var(--available) - 7.25rem);
    z-index: 1;
  }
</style>
