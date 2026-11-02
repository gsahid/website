<script>
  import { page } from '$app/stores';
  import { onMount } from 'svelte';

  let { children } = $props();

  const links = [
    { href: '/photography/projects', label: 'Portfolio' },
    { href: '/photography/about', label: 'About' }
  ];

  const currentPath = $derived($page.url.pathname.replace(/\/$/, ''));
  const isLanding = $derived(currentPath === '/photography');
  const isProject = $derived(currentPath.startsWith('/photography/projects/'));
  const isImmersive = $derived(isLanding || isProject || currentPath === '/photography/about');

  function isActive(href) {
    const path = $page.url.pathname.replace(/\/$/, '');
    const target = href.replace(/\/$/, '');
    if (target === '/photography/projects') return path.startsWith('/photography/projects');
    return path === target;
  }

  function blockImageAction(event) {
    const target = event.target;
    const insidePhotography = target?.closest?.('.photo-shell');
    const isProtectedAction = event.type === 'contextmenu' || target?.closest?.('img');
    if (insidePhotography && isProtectedAction) {
      event.preventDefault();
      event.stopPropagation();
    }
  }

  onMount(() => {
    document.addEventListener('contextmenu', blockImageAction, true);
    document.addEventListener('dragstart', blockImageAction, true);

    return () => {
      document.removeEventListener('contextmenu', blockImageAction, true);
      document.removeEventListener('dragstart', blockImageAction, true);
    };
  });
</script>

<div
  class:immersive={isImmersive}
  class:landing={isLanding}
  class="photo-shell"
>
  {#if !isImmersive}
    <header class="photo-header">
      <a class="logo" href="/photography">galuh sahid</a>
      <nav class="photo-nav" aria-label="Photography navigation">
        {#each links as link}
          <a href={link.href} class="photo-nav-link" class:current={isActive(link.href)}>{link.label}</a>
        {/each}
      </nav>
    </header>
  {/if}

  <main class="photo-main">
    {@render children()}
  </main>

  {#if !isImmersive}
    <footer class="photo-footer">
      <a href="/">&larr; back to galuhsahid.com</a>
    </footer>
  {/if}
</div>

<style>
  .photo-shell {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  .photo-shell :global(img) {
    -webkit-user-drag: none;
    -webkit-touch-callout: none;
    user-select: none;
  }

  .photo-shell.immersive {
    height: 100dvh;
    min-height: 0;
    padding: 8px;
    box-sizing: border-box;
    overflow: hidden;
    background: var(--palette-porcelain, #f5f2ea);
  }

  .photo-header {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    padding: var(--spacing-xl) var(--spacing-2xl);
    gap: var(--spacing-lg);
  }

  .logo {
    font-family: var(--font-serif);
    font-size: var(--text-xl);
    color: var(--text-primary);
    text-decoration: none;
    letter-spacing: 0.01em;
  }

  .photo-nav { display: flex; gap: var(--spacing-xl); }

  .photo-nav-link {
    font-family: var(--font-sans);
    font-size: var(--text-base);
    color: var(--text-secondary);
    text-decoration: none;
    padding-bottom: 2px;
    border-bottom: 1px solid transparent;
    transition: color var(--transition-fast, 150ms ease), border-color var(--transition-fast, 150ms ease);
  }

  .photo-nav-link:hover { color: var(--text-primary); }
  .photo-nav-link.current { color: var(--text-primary); border-bottom-color: var(--text-primary); }

  .photo-main {
    flex: 1;
    padding: var(--spacing-xl) 0 var(--spacing-3xl);
  }

  .immersive .photo-main { min-height: 0; padding: 0; }

  .photo-footer {
    padding: var(--spacing-xl) var(--spacing-2xl);
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }

  .photo-footer a { color: var(--text-muted); text-decoration: none; }
  .photo-footer a:hover { color: var(--text-primary); }

  @media (max-width: 700px) {
    .photo-shell.immersive { padding: 0; }
    .photo-header { padding: var(--spacing-lg) var(--spacing-md); flex-direction: row; flex-wrap: wrap; }
    .photo-nav { gap: var(--spacing-md); }
    .photo-footer { padding: var(--spacing-lg) var(--spacing-md); }
  }
</style>
