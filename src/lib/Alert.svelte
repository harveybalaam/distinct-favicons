<script lang="ts">
  import {
    CircleCheckIcon,
    CircleXIcon,
    InfoIcon,
    type LucideIcon,
    TriangleAlertIcon,
  } from "@lucide/svelte";

  interface AlertProps {
    text: string;
    variant: "error" | "info" | "success" | "warning";
  }

  const variantIconMap = {
    error: CircleXIcon,
    info: InfoIcon,
    success: CircleCheckIcon,
    warning: TriangleAlertIcon,
  } satisfies Record<AlertProps["variant"], LucideIcon>;

  const { text, variant }: AlertProps = $props();

  const Icon = $derived(variantIconMap[variant]);
</script>

<span class={`alert alert-${variant}`}>
  <span class="alert-icon">
    <Icon aria-label={variant} size={14} />
  </span>
  {text}
</span>

<style>
  span.alert {
    display: flex;
    align-items: center;
    gap: 0.25rem;

    width: fit-content;

    padding: 0.375rem;

    font-size: 0.8rem;

    border: 1px solid;
    border-radius: 0.625rem;
  }

  span.alert-icon {
    display: flex;
    align-items: center;
    flex-shrink: 0;
  }

  span.alert-error {
    color: var(--red);
    background-color: oklch(from var(--red) l c h / 5%);
    border-color: var(--red);
  }

  span.alert-info {
    color: var(--blue);
    background-color: oklch(from var(--blue) l c h / 5%);
    border-color: var(--blue);
  }

  span.alert-success {
    color: var(--green);
    background-color: oklch(from var(--green) l c h / 5%);
    border-color: var(--green);
  }

  span.alert-warning {
    color: var(--yellow);
    background-color: oklch(from var(--yellow) l c h / 5%);
    border-color: var(--yellow);
  }
</style>
