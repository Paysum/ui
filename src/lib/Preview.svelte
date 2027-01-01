<script lang="ts">
  import { tick, type Snippet } from 'svelte'
  import CodeSample from './CodeSample.svelte'

  let {
    svelte,
    react,
    peek = '',
    children,
  }: { svelte: string; react: string; peek?: string; children: Snippet } = $props()
  let open = $state(false)
  let source: HTMLDivElement
  async function toggleCode() {
    open = !open
    await tick()
    source?.querySelector<HTMLButtonElement>(open ? '[aria-pressed="true"]' : 'button')?.focus()
  }
  const closeScript = '</' + 'script>'
  const firstLine = $derived(
    (peek || svelte)
      .split('\n')
      .map((line) => line.trim())
      .find((line) => line && !line.startsWith('<script') && !line.startsWith('import ') && line !== closeScript) ?? '',
  )
</script>

<div class="overflow-hidden rounded-xl border border-line bg-background">
  <div class="flex min-h-60 min-w-0 items-center justify-center p-4 sm:min-h-80 sm:p-8 lg:p-12">
    {@render children()}
  </div>
  <div bind:this={source} class="border-t border-line bg-muted/50">
    {#if open}
      <CodeSample {svelte} {react} onclose={toggleCode} />
    {:else}
      <div class="flex flex-wrap items-center gap-3 bg-gradient-to-t from-muted to-transparent px-3 py-1.5">
        {#key firstLine}
          <!-- svelte-ignore a11y_no_noninteractive_tabindex (Scrollable source preview) -->
          <pre tabindex="0" role="group" aria-label="Source preview" class="min-w-0 flex-[1_1_6rem] overflow-x-auto overscroll-x-contain focus-visible:-outline-offset-2 py-1.5 pl-1 font-mono text-[13px] leading-6 text-muted-foreground"><code>{firstLine}</code></pre>
        {/key}
        <button
          type="button"
          class="ms-auto min-h-8 max-w-full rounded-full wrap-anywhere border border-line bg-background px-3 text-sm font-medium any-pointer-coarse:min-h-11"
          onclick={toggleCode}
        >
          View code
        </button>
      </div>
    {/if}
  </div>
</div>
