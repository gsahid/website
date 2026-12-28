<script>
  import { contactLinks, site } from '$lib/site';

  let { data } = $props();
  const title = $derived(`${data.writing.title} | Writings | ${site.title}`);
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={data.writing.excerpt || data.writing.title} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={data.writing.excerpt || data.writing.title} />
  <meta property="og:type" content="article" />
  <meta property="article:published_time" content={data.writing.date.toISOString()} />
</svelte:head>

<div class="writing-page">
  <header class="writing-header">
    <a class="writing-name" href="/">Galuh Sahid</a>
  </header>

  <main class="writing-layout">
    <aside class="writing-media">
      {#if data.writing.image}
        <figure>
          <img src={data.writing.image} alt={data.writing.imageAlt} />
          {#if data.writing.imageCaption}
            <figcaption>{data.writing.imageCaption}</figcaption>
          {/if}
        </figure>
      {/if}
    </aside>

    <article class="writing-article">
      <h1>{data.writing.title}</h1>
      <div class="writing-body">
        <time datetime={data.writing.date.toISOString()}>{data.writing.dateLabel}</time>
        <div class="writing-prose">{@html data.writing.html}</div>
      </div>
    </article>
  </main>

  <footer>
    <div class="footer-group pages">
      <span>Pages</span>
      <div class="footer-links">
        <a href="/">Work</a>
        <a href="/sketches">Sketches</a>
        <a href="/">Talks</a>
        <a href="/photography">Photography</a>
        <a href="/">Writings</a>
        <a href="/field-notes">Field Notes</a>
      </div>
    </div>
    <div class="footer-group">
      <span>Contact</span>
      <div class="contact-links">
        {#each contactLinks as link}
          <a href={link.href}>{link.label}</a>
        {/each}
      </div>
    </div>
  </footer>
</div>

<style>
  .writing-page {
    min-height: 100dvh;
    overflow-x: clip;
    background: var(--palette-porcelain);
    color: #090909;
  }

  .writing-header {
    position: sticky;
    top: 0;
    z-index: 20;
    padding: 40px;
    background: var(--palette-porcelain);
  }

  .writing-name {
    display: inline-block;
    background: var(--palette-porcelain);
    color: #090909;
    font: 700 25px/1.2 var(--font-sans);
    text-decoration: none;
  }

  .writing-layout {
    display: grid;
    grid-template-columns: 50% 50%;
    margin-top: 80px;
  }

  .writing-media {
    padding: 184px 0 80px 135px;
  }

  .writing-media figure {
    width: min(396px, calc(100% - 40px));
    margin: 0;
  }

  .writing-media img {
    display: block;
    width: 100%;
    aspect-ratio: 3 / 2;
    object-fit: cover;
  }

  .writing-media figcaption {
    margin-top: 24px;
    font: 500 14px/1.35 var(--font-mono);
  }

  .writing-article {
    padding: 0 40px 100px 12px;
  }

  h1 {
    position: sticky;
    top: 40px;
    z-index: 21;
    max-width: 23ch;
    padding: 0;
    margin: 0;
    background: var(--palette-porcelain);
    color: #090909;
    font: 700 26px/1.25 var(--font-sans);
    letter-spacing: -.02em;
  }

  .writing-body {
    display: grid;
    grid-template-columns: 88px minmax(0, 1fr);
    gap: 29px;
    margin: 33px 0 0 -119px;
  }

  .writing-body time {
    position: sticky;
    top: 40px;
    z-index: 21;
    align-self: start;
    padding-top: 2px;
    background: var(--palette-porcelain);
    font: 400 15px/1.4 var(--font-mono);
  }

  .writing-prose {
    max-width: 535px;
  }

  .writing-prose :global(p),
  .writing-prose :global(ul),
  .writing-prose :global(ol) {
    margin: 0 0 25px;
    font: 400 17px/1.42 var(--font-serif);
  }

  .writing-prose :global(ul),
  .writing-prose :global(ol) {
    padding-left: 1.25rem;
  }

  .writing-prose :global(li + li) {
    margin-top: 8px;
  }

  .writing-prose :global(li p img) {
    display: block;
    width: 260px !important;
    max-width: 260px !important;
    height: auto;
    margin: 0 auto 16px;
    mix-blend-mode: multiply;
  }

  .writing-prose :global(h2),
  .writing-prose :global(h3) {
    margin: 40px 0 16px;
    color: #090909;
    font: 700 20px/1.2 var(--font-sans);
    letter-spacing: 0;
  }

  .writing-prose :global(em) { font-style: italic; }
  .writing-prose :global(a) { color: inherit; text-decoration-color: var(--palette-meadow); text-underline-offset: 3px; }
  .writing-prose :global(a:hover) { color: var(--palette-meadow); }

  footer {
    min-height: 220px;
    padding: 52px 40px;
    display: flex;
    gap: 77px;
    background: var(--palette-meadow);
  }

  .footer-group { min-width: 175px; }
  .footer-group > span {
    display: block;
    margin-bottom: 14px;
    color: #5A5656;
    font: 400 16px/1.25 var(--font-mono);
  }

  .footer-links { display: grid; grid-template-columns: 160px 180px; }
  .footer-group a {
    color: #090909;
    font: 400 20px/1.25 var(--font-sans);
    text-decoration: none;
  }

  .contact-links { display: flex; flex-direction: column; }

  @media (max-width: 900px) {
    .writing-header { padding: 28px 24px; }
    .writing-layout { grid-template-columns: 1fr; margin-top: 72px; }
    .writing-media { order: 2; padding: 48px 24px 72px; }
    .writing-media figure { width: min(396px, 100%); }
    .writing-article { padding: 0 24px; }
    .writing-body { grid-template-columns: 1fr; gap: 16px; margin: 32px 0 0; }
    h1 { top: 62px; }
    .writing-body time {
      position: static;
      padding: 0;
    }
    .writing-prose { max-width: 42rem; }
    footer { padding: 40px 24px 48px; flex-wrap: wrap; gap: 40px; }
  }
</style>
