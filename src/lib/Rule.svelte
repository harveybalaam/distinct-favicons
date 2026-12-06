<script lang="ts">
  import { ChevronRightIcon, ImageIcon } from "@lucide/svelte";
  import Switch from "./inputs/Switch.svelte";

  interface RuleProps {
    enabled: boolean;
    name: string;
    pattern: string;
  }

  const { enabled, name, pattern }: RuleProps = $props();
</script>

<div class="favicon-rule" class:favicon-rule-disabled={!enabled}>
  <span class="favicon-preview">
    <ImageIcon size={22} />
  </span>
  <div class="favicon-rule-details">
    <button class="favicon-rule-title">
      <h3>{name}</h3>
      <span>
        <ChevronRightIcon size={16} />
      </span>
    </button>
    <span class="favicon-rule-pattern">{pattern}</span>
  </div>
  <Switch
    ariaLabel={`${enabled ? "Disable" : "Enable"} ${name}`}
    defaultChecked={enabled}
    name="enabled"
  />
</div>

<style>
  h3 {
    font-size: 1rem;
    font-weight: 700;

    color: var(--text);

    margin: 0;
  }

  .favicon-preview {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;

    width: 2rem;
    height: 2rem;

    border: 2px dashed var(--border);
    border-radius: 0.75rem;

    color: var(--border);
  }

  .favicon-rule {
    display: flex;
    align-items: center;
    gap: 0.5rem;

    position: relative;

    padding: 0.75rem;
  }

  .favicon-rule-details {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    flex: 1;
    gap: 0.25rem;
  }

  /* ignores switch due to scoped styles */
  .favicon-rule.favicon-rule-disabled > * {
    opacity: 60%;
  }

  .favicon-rule-title {
    display: flex;
    align-items: center;
    gap: 0.125rem;

    margin-right: 0.25rem;
    padding: 0;

    text-align: start;
    overflow-wrap: anywhere;

    background: none;
    border: none;
    border-radius: 0.375rem;

    outline-offset: 1px !important;
  }

  .favicon-rule-title:hover {
    cursor: pointer;
  }

  .favicon-rule-title > span {
    display: flex;
    align-items: center;

    color: var(--overlay-0);

    transition-property: transform, color;
    transition-duration: 200ms;
  }

  .favicon-rule-title:hover > span,
  .favicon-rule-title:focus > span {
    color: var(--text);
    transform: translate(0.25rem);
  }

  .favicon-rule-pattern {
    font-family: monospace;
    color: var(--subtext-0);
    font-size: 0.75rem;
  }
</style>
