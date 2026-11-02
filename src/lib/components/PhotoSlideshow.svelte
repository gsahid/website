<script>
  import SiteHeader from '$lib/components/SiteHeader.svelte';
  import { onMount } from 'svelte';

  let { photos = [], projectItems = [], allowGrid = false, description = '', projectTitle = '' } = $props();

  let index = $state(0);
  let dragStart = $state(null);
  let projectsOpen = $state(false);
  let gridOpen = $state(false);
  let aboutOpen = $state(false);
  const count = $derived(photos.length);
  const current = $derived(photos[index]);

  onMount(() => {
    projectsOpen = new URLSearchParams(window.location.search).get('projects') === 'open';
  });

  function go(delta) {
    if (count < 2) return;
    index = (index + delta + count) % count;
  }

  function onKey(event) {
    if (event.key === 'Escape' && aboutOpen) {
      aboutOpen = false;
      return;
    }
    if (event.key === 'Escape' && gridOpen) {
      gridOpen = false;
      return;
    }
    if (gridOpen || aboutOpen) return;
    if (event.key === 'ArrowLeft') go(-1);
    if (event.key === 'ArrowRight') go(1);
  }

  function selectPhoto(photoIndex) {
    index = photoIndex;
    gridOpen = false;
  }

  function toggleGrid() {
    gridOpen = !gridOpen;
    if (gridOpen) aboutOpen = false;
  }

  function toggleAbout() {
    aboutOpen = !aboutOpen;
    if (aboutOpen) {
      gridOpen = false;
      projectsOpen = false;
    }
  }

  function startDrag(event) {
    if (event.target.closest('button, a')) return;
    dragStart = event.clientX;
    event.currentTarget.setPointerCapture?.(event.pointerId);
  }

  function endDrag(event) {
    if (dragStart === null) return;
    const distance = event.clientX - dragStart;
    dragStart = null;
    if (Math.abs(distance) > 50) go(distance < 0 ? 1 : -1);
  }

  $effect(() => {
    if (typeof window === 'undefined' || count < 2) return;
    for (const offset of [-1, 1]) {
      const image = new Image();
      image.decoding = 'async';
      image.src = photos[(index + offset + count) % count].src;
    }
  });
</script>

<svelte:window onkeydown={onKey} />

{#if current}
  <section
    class="slideshow"
    aria-roledescription="carousel"
    aria-label="Selected photography"
    onpointerdown={startDrag}
    onpointerup={endDrag}
    onpointercancel={() => dragStart = null}
  >
    {#if gridOpen}
      <div class="photo-grid" aria-label="All photographs">
        {#each photos as photo, photoIndex}
          <button
            class:current-grid-item={photoIndex === index}
            class="grid-item"
            type="button"
            aria-label={`View photograph ${photoIndex + 1}`}
            onclick={() => selectPhoto(photoIndex)}
          >
            <img src={photo.thumbSrc || photo.src} alt={photo.caption || ''} loading="lazy" decoding="async" draggable="false" />
            <span class="grid-image-guard" aria-hidden="true"></span>
          </button>
        {/each}
      </div>
    {:else}
      {#key current.src}
        <img
          class="photograph"
          src={current.src}
          alt={current.caption || `Selected photograph ${index + 1} of ${count}`}
          draggable="false"
          decoding="async"
          fetchpriority="high"
        />
      {/key}

      <div class="image-guard" aria-hidden="true"></div>
    {/if}

    <SiteHeader title="Photography" overlay inverse />

    {#if aboutOpen}
      <button
        class="about-backdrop"
        type="button"
        aria-label="Close project description"
        onclick={() => aboutOpen = false}
      ></button>
      <div class="project-description" id="project-description" role="dialog" aria-label="About this project">
        {#if projectTitle}
          <h2>{projectTitle}</h2>
        {/if}
        {#each description.split('\n\n') as paragraph}
          <p>{paragraph}</p>
        {/each}
      </div>
    {/if}

    {#if !gridOpen && !aboutOpen}
      <button class="arrow arrow-previous" type="button" aria-label="Previous photograph" onclick={() => go(-1)}>
        <span aria-hidden="true">‹</span>
      </button>
      <button class="arrow arrow-next" type="button" aria-label="Next photograph" onclick={() => go(1)}>
        <span aria-hidden="true">›</span>
      </button>
    {/if}

    <nav class="bottom-nav" aria-label="Photography navigation">
      <div class="projects-menu">
        {#if projectsOpen}
          <div class="project-list" id="project-list">
            {#each projectItems as project}
              <a href={`/photography/projects/${project.slug}`}>{project.title}</a>
            {/each}
          </div>
        {/if}
        <button
          class:open={projectsOpen}
          class="projects-trigger"
          type="button"
          aria-expanded={projectsOpen}
          aria-controls="project-list"
          onclick={() => projectsOpen = !projectsOpen}
        >Works</button>
      </div>
      <a href="/photography/about">About</a>
    </nav>

    <div class="view-controls">
      <p class="counter" aria-live="polite">
        <span>{String(index + 1).padStart(2, '0')}</span>
        <span aria-hidden="true">/</span>
        <span>{String(count).padStart(2, '0')}</span>
      </p>
      {#if allowGrid}
        <button
          class:active={gridOpen}
          class="grid-toggle"
          type="button"
          aria-label={gridOpen ? 'Return to slideshow' : 'View photographs as a grid'}
          aria-pressed={gridOpen}
          onclick={toggleGrid}
        >
          <svg viewBox="0 0 18 18" aria-hidden="true">
            <rect x="1" y="1" width="6" height="6"></rect>
            <rect x="11" y="1" width="6" height="6"></rect>
            <rect x="1" y="11" width="6" height="6"></rect>
            <rect x="11" y="11" width="6" height="6"></rect>
          </svg>
        </button>
      {/if}
      {#if description}
        <button
          class:active={aboutOpen}
          class="about-toggle"
          type="button"
          aria-expanded={aboutOpen}
          aria-controls="project-description"
          onclick={toggleAbout}
        >About the series</button>
      {/if}
    </div>
  </section>
{/if}

<style>
  .slideshow {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
    background: #171717;
    color: #fff;
    user-select: none;
    touch-action: pan-y;
  }

  .photograph {
    width: 100%;
    height: 100%;
    display: block;
    object-fit: cover;
    animation: reveal 480ms ease both;
  }

  .image-guard {
    position: absolute;
    inset: 0;
    z-index: 1;
    background: transparent;
    -webkit-touch-callout: none;
  }

  .photo-grid {
    position: absolute;
    inset: 0;
    z-index: 1;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-auto-rows: max-content;
    align-content: start;
    align-items: start;
    gap: clamp(20px, 1.6vw, 32px);
    padding: 112px clamp(32px, 3vw, 56px) 112px;
    overflow-y: auto;
    background: #111;
    scrollbar-width: thin;
  }

  .grid-item {
    position: relative;
    align-self: start;
    width: 100%;
    min-width: 0;
    aspect-ratio: 4 / 3;
    padding: 0;
    overflow: hidden;
    border: 1px solid transparent;
    background: #1b1b1b;
    cursor: pointer;
  }

  .grid-item.current-grid-item { border-color: rgba(255, 255, 255, .72); }

  .grid-item img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 220ms ease, opacity 220ms ease;
  }

  .grid-item:hover img { transform: scale(1.02); opacity: .86; }

  .grid-image-guard {
    position: absolute;
    inset: 0;
    z-index: 1;
    background: transparent;
  }

  .bottom-nav {
    position: absolute;
    left: 31px;
    right: 31px;
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
  }

  .bottom-nav { bottom: 27px; align-items: flex-end; }

  .bottom-nav a,
  .projects-trigger {
    margin: 0;
    color: #fff;
    font-family: var(--font-sans);
    text-decoration: none;
    text-shadow: 0 1px 18px rgba(0, 0, 0, .32);
  }

  .bottom-nav a {
    font-size: clamp(1.1rem, 1.7vw, 1.55rem);
    font-weight: 400;
    line-height: 1.2;
  }

  .projects-menu {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 22px;
  }

  .projects-trigger {
    padding: 0;
    border: 0;
    background: transparent;
    font-size: clamp(1.1rem, 1.7vw, 1.55rem);
    font-weight: 400;
    line-height: 1.2;
  }

  .projects-trigger.open { font-weight: 700; }

  .project-list {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 11px;
    animation: menu-in 180ms ease both;
  }

  .project-list a {
    font-size: clamp(1.15rem, 1.8vw, 1.65rem);
    white-space: nowrap;
  }

  .bottom-nav > a::after {
    content: '';
    display: block;
    width: 100%;
    height: 2px;
    margin-top: 3px;
    background: currentColor;
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 180ms ease;
  }

  .bottom-nav > a:hover::after,
  .bottom-nav > a:focus-visible::after {
    transform: scaleX(1);
  }

  .arrow {
    position: absolute;
    top: 50%;
    z-index: 3;
    display: grid;
    width: 56px;
    height: 72px;
    padding: 0;
    place-items: center;
    transform: translateY(-50%);
    border: 0;
    background: transparent;
    color: #fff;
    font: 400 60px/.8 var(--font-sans);
    text-shadow: 0 1px 16px rgba(0, 0, 0, .5);
    transition: transform 160ms ease, opacity 160ms ease;
  }

  .arrow:hover { transform: translateY(-50%) scale(1.09); }
  .arrow:focus-visible { outline: 2px solid #fff; outline-offset: -4px; }
  .arrow-previous { left: 18px; }
  .arrow-next { right: 18px; }

  .view-controls {
    position: absolute;
    left: 50%;
    bottom: 25px;
    z-index: 2;
    display: flex;
    align-items: center;
    gap: 14px;
    transform: translateX(-50%);
  }

  .about-backdrop {
    position: absolute;
    inset: 0;
    z-index: 2;
    padding: 0;
    border: 0;
    background: rgba(12, 12, 12, .68);
    cursor: pointer;
    animation: fade-in 180ms ease both;
  }

  .project-description {
    position: absolute;
    left: 50%;
    top: 50%;
    z-index: 3;
    width: min(640px, calc(100% - 48px));
    transform: translate(-50%, -50%);
    color: rgba(255, 255, 255, .82);
    font: 400 clamp(1.05rem, 1.3vw, 1.25rem)/1.58 var(--font-serif);
    text-align: left;
    text-shadow: 0 1px 18px rgba(0, 0, 0, .45);
    animation: description-in 220ms ease both;
  }

  .project-description p {
    margin: 0;
    color: inherit;
  }
  .project-description p + p { margin-top: 1em; }

  .project-description h2 {
    margin: 0 0 .75em;
    color: inherit;
    font: 600 clamp(1.5rem, 2.4vw, 2.1rem)/1.15 var(--font-sans);
    letter-spacing: -.015em;
  }

  .counter {
    display: flex;
    gap: 6px;
    margin: 0;
    color: rgba(255, 255, 255, .82);
    font: 500 .78rem/1 var(--font-mono);
    letter-spacing: .08em;
  }

  .grid-toggle {
    display: grid;
    width: 28px;
    height: 28px;
    padding: 5px;
    place-items: center;
    border: 1px solid rgba(255, 255, 255, .42);
    background: rgba(0, 0, 0, .18);
    color: #fff;
    cursor: pointer;
  }

  .grid-toggle:hover,
  .grid-toggle.active { background: #fff; color: #111; }
  .grid-toggle:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
  .grid-toggle svg { width: 100%; height: 100%; fill: currentColor; }

  .about-toggle {
    padding: 5px 0;
    border: 0;
    background: transparent;
    color: rgba(255, 255, 255, .82);
    font: 500 .78rem/1 var(--font-mono);
    letter-spacing: .06em;
    cursor: pointer;
  }

  .about-toggle:hover,
  .about-toggle.active { color: #fff; }
  .about-toggle:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }

  @keyframes reveal {
    from { opacity: .55; transform: scale(1.008); }
    to { opacity: 1; transform: scale(1); }
  }

  @keyframes menu-in {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes fade-in {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  @keyframes description-in {
    from { opacity: 0; transform: translate(-50%, calc(-50% + 8px)); }
    to { opacity: 1; transform: translate(-50%, -50%); }
  }

  @media (max-width: 700px) {
    .bottom-nav { left: 20px; right: 20px; }
    .bottom-nav { bottom: 22px; }
    .arrow { width: 46px; height: 58px; font-size: 48px; }
    .arrow-previous { left: 4px; }
    .arrow-next { right: 4px; }
    .photo-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 14px;
      padding: 84px 14px 96px;
    }
    .view-controls { bottom: 18px; }
    .counter { font-size: .68rem; }
    .project-description {
      width: calc(100% - 48px);
      font-size: .9rem;
      line-height: 1.48;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .photograph,
    .about-backdrop,
    .project-description { animation: none; }
  }
</style>
