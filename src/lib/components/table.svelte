<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cn } from '../utils'

  let { class: className, children, ...rest }: HTMLAttributes<HTMLTableElement> & { class?: string } =
    $props()
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex (keyboard access to wide tables) -->
<div class="min-w-0 max-w-full overflow-x-auto overscroll-x-contain focus-visible:-outline-offset-2"
  tabindex="0" role="group" aria-label={rest['aria-label'] ?? 'Scrollable table'}>
  <table class={cn('w-full border-collapse text-start text-sm', className)} {...rest}>
    {@render children?.()}
  </table>
</div>
