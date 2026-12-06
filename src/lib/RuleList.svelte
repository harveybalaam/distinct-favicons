<script lang="ts">
  import { FunnelIcon, PlusIcon } from "@lucide/svelte";
  import Alert from "./Alert.svelte";
  import Button from "./buttons/Button.svelte";
  import IconButton from "./buttons/IconButton.svelte";
  import Rule from "./Rule.svelte";
  import Search from "./Search.svelte";
  import TitleBar from "./TitleBar.svelte";
  import { getRules } from "../utils/get-rules";
  import { nav } from "../utils/nav.svelte";

  const handleNewRuleClick = () => {
    nav.push({ name: "create" });
  };
</script>

<div class="rules-list">
  <div class="title-container">
    <TitleBar title="Rules">
      <Button
        ariaLabel="New Rule"
        icon={PlusIcon}
        onClick={handleNewRuleClick}
        text="New"
      />
      <IconButton
        ariaLabel="Filter Rules"
        icon={FunnelIcon}
        onClick={() => {}}
        size="sm"
      />
    </TitleBar>
    <Search />
  </div>
  {#await getRules()}
    <div class="list-container">
      <p>Loading rules...</p>
    </div>
  {:then rules}
    <ul class="list-container">
      {#each rules as { enabled, name, pattern }}
        <li>
          <Rule {enabled} {name} {pattern} />
        </li>
      {/each}
    </ul>
  {:catch}
    <div class="list-container">
      <Alert text="Unable to load saved rules" variant="warning" />
    </div>
  {/await}
</div>

<style>
  .rules-list {
    display: flex;
    flex-direction: column;
    flex: 1;
    padding: 1rem;
    min-height: 0;
  }

  .title-container {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;

    margin-bottom: 0.75rem;
  }

  .list-container {
    display: flex;
    flex-direction: column;
    flex: 1;

    padding: 0.25rem;
    margin: 0;

    border-radius: 1.25rem;
    border: 1px solid var(--border);
  }

  ul.list-container {
    min-height: 0;

    overflow: scroll;
    scrollbar-width: none;

    list-style: none;
  }

  div.list-container {
    align-items: center;
    justify-content: center;
  }

  li {
    position: relative;
  }

  ul > li:not(:last-child)::after {
    content: "";
    position: absolute;
    left: 0.75rem;
    right: 0.75rem;
    bottom: -0rem;
    height: 1px;
    background: var(--border);
  }
</style>
