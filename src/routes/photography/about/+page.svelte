<script>
  import { projects } from '$lib/photography';
  import { site } from '$lib/site';

  let projectsOpen = $state(false);

  const exhibitions = [
    {
      title: 'Montreal Street Photography Festival',
      location: 'Montreal',
      year: '2025',
      href: 'https://www.mspfestival.com/cafe-leo'
    },
    {
      title: 'Seen By Her',
      location: 'Jakarta',
      year: '2025',
      href: 'https://www.instagram.com/p/DIZN3ZXB3K7/'
    },
    {
      title: 'Bandung Street Photo Festival',
      location: 'Bandung',
      year: '2024',
      href: 'https://www.instagram.com/bandungstreetphotofestival'
    }
  ];

  const publications = [
    {
      title: "No Man's Land",
      detail: 'Eyeshot Magazine',
      href: 'https://www.eyeshotstreetphotography.com/shop/magazines/no-mans-land-18'
    },
    {
      title: 'Photographer of the Week',
      detail: 'All About Photo',
      href: 'https://www.all-about-photo.com/all-about-photo-contest.php?cid=108'
    },
    {
      title: 'Honorable Mention',
      detail: 'Paris International Street Photo Awards',
      href: 'https://www.streetphotoawards.art/site/winners-gallery/spa-2024/single/honorable-mention'
    }
  ];
</script>

<svelte:head>
  <title>About | Photography | {site.title}</title>
  <meta name="description" content="About Galuh Sahid's street photography practice, exhibitions, publications, and awards." />
</svelte:head>

<article class="about-page">
  <header class="topbar">
    <a class="brand" href="/">Galuh Sahid</a>
    <a class="section-link" href="/photography">Photography</a>
  </header>

  <div class="about-content">
    <p class="lede">
      Indonesian street photographer currently based in Berlin. For prints or
      inquiries, reach me at
      <a href="mailto:galuh.sahid@protonmail.com">galuh.sahid@protonmail.com</a>.
    </p>

    <section>
      <h2>Exhibitions</h2>
      <ul>
        {#each exhibitions as item}
          <li>
            <a href={item.href}>{item.title}</a>
            <span>{item.location}, {item.year}</span>
          </li>
        {/each}
      </ul>
    </section>

    <section>
      <h2>Publications &amp; Awards</h2>
      <ul>
        {#each publications as item}
          <li>
            <a href={item.href}>{item.title}</a>
            <span>{item.detail}</span>
          </li>
        {/each}
      </ul>
    </section>
  </div>

  <nav class="bottom-nav" aria-label="Photography navigation">
    <div class="projects-menu">
      {#if projectsOpen}
        <div class="project-list" id="about-project-list">
          {#each projects as project}
            <a href={`/photography/projects/${project.slug}`}>{project.title}</a>
          {/each}
        </div>
      {/if}
      <button
        class:open={projectsOpen}
        class="projects-trigger"
        type="button"
        aria-expanded={projectsOpen}
        aria-controls="about-project-list"
        onclick={() => projectsOpen = !projectsOpen}
      >Works</button>
    </div>
    <span aria-current="page">About</span>
  </nav>
</article>

<style>
  .about-page {
    position: relative;
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100%;
    overflow-y: auto;
    background: var(--palette-porcelain);
    color: #090909;
    font-family: var(--font-serif);
  }

  .topbar {
    position: sticky;
    top: 0;
    z-index: 4;
    display: flex;
    flex-shrink: 0;
    justify-content: space-between;
    align-items: center;
    gap: 24px;
    width: 100%;
    padding: 28px 31px 48px;
    background: linear-gradient(0deg, rgba(252, 249, 241, 0), var(--palette-porcelain) 45%);
  }

  .bottom-nav {
    position: sticky;
    bottom: 0;
    z-index: 4;
    display: flex;
    flex-shrink: 0;
    align-items: flex-end;
    justify-content: space-between;
    gap: 24px;
    width: 100%;
    margin-top: auto;
    padding: 48px 31px 27px;
    background: linear-gradient(180deg, rgba(252, 249, 241, 0), var(--palette-porcelain) 45%);
  }

  .brand,
  .section-link,
  .bottom-nav a,
  .bottom-nav span,
  .projects-trigger {
    color: #090909;
    font-family: var(--font-sans);
    text-decoration: none;
  }

  .brand,
  .section-link {
    font-size: clamp(1.25rem, 1.9vw, 1.75rem);
    font-weight: 700;
    line-height: 1.1;
    letter-spacing: -.025em;
  }

  .bottom-nav a,
  .bottom-nav span,
  .projects-trigger {
    font-size: clamp(1.1rem, 1.7vw, 1.55rem);
    line-height: 1.2;
  }

  .bottom-nav span { font-weight: 700; }

  .projects-menu {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 13px;
  }

  .projects-trigger {
    padding: 0;
    border: 0;
    background: transparent;
    cursor: pointer;
  }

  .projects-trigger.open { font-weight: 700; }

  .project-list {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
    animation: menu-in 180ms ease both;
  }

  .brand::after,
  .section-link::after,
  .bottom-nav a::after {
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

  .brand:hover::after,
  .brand:focus-visible::after,
  .section-link:hover::after,
  .section-link:focus-visible::after,
  .bottom-nav a:hover::after,
  .bottom-nav a:focus-visible::after {
    transform: scaleX(1);
  }

  .about-content {
    width: min(100% - 48px, 680px);
    margin: 0 auto;
    padding: clamp(48px, 8vh, 88px) 0 72px;
  }

  .lede {
    margin: 0 0 54px;
    color: #090909;
    font: 400 clamp(1.05rem, 1.3vw, 1.25rem)/1.58 var(--font-serif);
  }

  .lede a {
    color: inherit;
    text-decoration-thickness: 1px;
    text-underline-offset: 3px;
  }

  section { margin-bottom: 52px; }

  h2 {
    margin: 0;
    padding: 0 0 10px;
    border-bottom: 1px solid rgba(9, 9, 9, .16);
    color: rgba(9, 9, 9, .55);
    font: 500 .78rem/1.2 var(--font-mono);
    letter-spacing: .09em;
    text-transform: uppercase;
  }

  ul { margin: 0; padding: 0; list-style: none; }

  li {
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 12px 0 11px;
    border-bottom: 1px solid rgba(9, 9, 9, .10);
  }

  li a {
    width: fit-content;
    color: #090909;
    font: 400 1.05rem/1.4 var(--font-serif);
    text-decoration: none;
  }

  li a:hover,
  li a:focus-visible { text-decoration: underline; text-underline-offset: 3px; }

  li span {
    color: rgba(9, 9, 9, .48);
    font: 500 .75rem/1.4 var(--font-mono);
    letter-spacing: .055em;
    text-transform: uppercase;
  }

  @keyframes menu-in {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @media (max-width: 800px) {
    .about-page { min-height: 100dvh; }
    .topbar { padding: 21px 20px 40px; }
    .bottom-nav {
      padding: 44px 20px 22px;
    }
    .about-content {
      width: calc(100% - 40px);
      margin: 0 auto;
      padding: 28px 0 32px;
    }
    .lede { margin-bottom: 44px; }
    section { margin-bottom: 42px; }
  }
</style>
