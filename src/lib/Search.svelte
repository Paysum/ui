<script lang="ts">
  import { docs, products } from './docs'

  let query = $state('')
  let trigger: HTMLButtonElement
  let dialog: HTMLDialogElement
  let field: HTMLInputElement
  let closeButton: HTMLButtonElement

  const pages = [
    { href: '/docs', title: 'Introduction', group: 'Docs' },
    { href: '/docs/components', title: 'Components', group: 'Docs' },
    ...docs.map((item) => ({ href: `/docs/${item.slug}`, title: item.title, group: 'Components' })),
    ...products.map((item) => ({ href: item.href, title: item.title, group: 'Product' })),
  ]

  const results = $derived(
    pages.filter((item) => item.title.toLowerCase().includes(query.trim().toLowerCase())),
  )

  function show() {
    if (!dialog.open) {
      // showModal restores focus to the active element when the dialog closes.
      if (document.activeElement === document.body) trigger.focus({ preventScroll: true })
      dialog.showModal()
    }
    field.focus()
  }

  function onKey(event: KeyboardEvent) {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault()
      show()
    } else if (dialog.open && event.key === 'Tab') {
      if (event.shiftKey && document.activeElement === field) {
        event.preventDefault()
        closeButton.focus()
      } else if (!event.shiftKey && document.activeElement === closeButton) {
        event.preventDefault()
        field.focus()
      }
    }
  }
</script>

<svelte:window onkeydown={onKey} />

<button
  bind:this={trigger}
  type="button"
  class="hidden h-8 items-center gap-2 rounded-full bg-muted px-3 text-sm text-muted-foreground md:inline-flex"
  aria-haspopup="dialog"
  onclick={() => {
    trigger.focus({ preventScroll: true })
    show()
  }}
>
  Search
  <kbd class="rounded border border-line bg-background px-1.5 font-sans text-[11px] text-muted-foreground">⌘K</kbd>
</button>

<dialog
  bind:this={dialog}
  closedby="any"
  aria-label="Search documentation"
  class="mx-auto mt-[12vh] max-h-[80dvh] w-[calc(100%_-_2rem)] max-w-lg overflow-auto rounded-xl border border-line bg-background p-0 text-fg shadow-[0_16px_40px_rgba(0,0,0,0.12)] backdrop:bg-fg/20"
>
  <input
    bind:this={field}
    bind:value={query}
    class="h-12 w-full border-b border-line bg-transparent pr-16 pl-4 text-sm placeholder:text-muted-foreground focus-visible:-outline-offset-2"
    aria-label="Search components"
    placeholder="Search components"
  />
  <ul class="max-h-80 overflow-auto p-2">
    {#each results as item (item.href)}
      <li>
        <a
          href={item.href}
          class="flex items-center justify-between rounded-lg px-3 py-2 text-sm hover:bg-muted"
          onclick={() => dialog.close()}
        >
          {item.title}
          <span class="text-xs text-muted-foreground">{item.group}</span>
        </a>
      </li>
    {:else}
      <li class="px-3 py-6 text-center text-sm text-muted-foreground">No matches.</li>
    {/each}
  </ul>
  <button
    bind:this={closeButton}
    type="button"
    aria-label="Close search"
    class="absolute top-2 right-2 h-8 rounded-md px-2 text-xs text-muted-foreground hover:bg-muted hover:text-fg"
    onclick={() => dialog.close()}
  >Esc</button>
</dialog>
