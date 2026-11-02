<script>
  import { contactLinks } from '$lib/site';
  import { formatFieldNotePostDate } from '$lib/field-notes-format';

  let { note } = $props();
</script>

<div class="field-note-page">
  <header class="field-note-site-header">
    <a class="field-note-name" href="/">Galuh Sahid</a>
  </header>

  <main class="field-note-layout">
    <aside class="field-note-media" aria-hidden="true"></aside>

    <article class="field-note-article">
      <div class="field-note-heading">
        <h1>{note.title}</h1>
        {#if note.subtitle}
          <p class="field-note-subtitle">{note.subtitle}</p>
        {/if}
      </div>

      {#if note.featuredImage}
        <figure class="field-note-figure field-note-featured-figure">
          <img src={note.featuredImage} alt={note.title} />
        </figure>
      {/if}

      <div class="field-note-body">
        <div class="field-note-meta-column">
          <time datetime={note.dateIso}>{formatFieldNotePostDate(note.date)}</time>
          {#if note.category}
            <a class="field-note-category" href={`/field-notes/category/${note.categorySlug}/`}>
              {note.category}
            </a>
          {/if}
        </div>

        <div class="field-note-prose">
          {@html note.html}
        </div>
      </div>
    </article>
  </main>

  <nav class="field-note-navigation" aria-label="Field note navigation">
    <div class="field-note-nav-side field-note-nav-side-prev">
      {#if note.prevNote}
        <a class="field-note-nav-link" href={note.prevNote.url}>
          <span class="field-note-nav-label">← Prev</span>
          <span>{note.prevNote.title}</span>
        </a>
      {/if}
    </div>

    <div class="field-note-nav-center">
      <a href="/field-notes/">Back to Field Notes</a>
    </div>

    <div class="field-note-nav-side field-note-nav-side-next">
      {#if note.nextNote}
        <a class="field-note-nav-link field-note-nav-link-next" href={note.nextNote.url}>
          <span class="field-note-nav-label">Next →</span>
          <span>{note.nextNote.title}</span>
        </a>
      {/if}
    </div>
  </nav>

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
  .field-note-page {
    min-height: 100dvh;
    overflow-x: clip;
    background: var(--palette-porcelain);
    color: #090909;
  }

  .field-note-site-header {
    position: sticky;
    top: 0;
    z-index: 20;
    padding: 40px;
    background: var(--palette-porcelain);
  }

  .field-note-name {
    display: inline-block;
    background: var(--palette-porcelain);
    color: #090909;
    font: 700 25px/1.2 var(--font-sans);
    text-decoration: none;
  }

  .field-note-layout {
    display: grid;
    grid-template-columns: 50% 50%;
    margin-top: 80px;
  }

  .field-note-article {
    padding: 0 40px 100px 12px;
  }

  .field-note-heading {
    position: sticky;
    top: 40px;
    z-index: 21;
    background: var(--palette-porcelain);
  }

  h1 {
    max-width: 23ch;
    padding: 0;
    margin: 0;
    color: #090909;
    font: 700 26px/1.25 var(--font-sans);
    letter-spacing: -.02em;
  }

  .field-note-subtitle {
    margin: 8px 0 0;
    font: 500 20px/1.3 var(--font-sans);
  }

  .field-note-body {
    display: grid;
    grid-template-columns: 88px minmax(0, 1fr);
    gap: 29px;
    margin: 33px 0 0 -119px;
  }

  .field-note-meta-column {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .field-note-meta-column time {
    position: sticky;
    top: 40px;
    z-index: 21;
    padding-top: 2px;
    background: var(--palette-porcelain);
    font: 400 15px/1.4 var(--font-mono);
    white-space: nowrap;
  }

  .field-note-category {
    color: #090909;
    font: 400 13px/1.35 var(--font-mono);
    text-decoration-color: var(--palette-meadow);
    text-underline-offset: 3px;
    transition: color var(--transition-fast);
  }

  .field-note-category:hover,
  .field-note-category:focus-visible {
    color: var(--palette-meadow);
  }

  .field-note-prose {
    max-width: 535px;
  }

  .field-note-prose :global(p),
  .field-note-prose :global(ul),
  .field-note-prose :global(ol),
  .field-note-prose :global(blockquote) {
    margin: 0 0 25px;
    font: 400 17px/1.42 var(--font-serif);
  }

  .field-note-prose :global(em) { font-style: italic; }

  .field-note-prose :global(a) {
    color: inherit;
    text-decoration-color: var(--palette-meadow);
    text-underline-offset: 3px;
  }

  .field-note-prose :global(a:hover),
  .field-note-prose :global(a:focus-visible) {
    color: var(--palette-meadow);
  }

  .field-note-prose :global(strong) { font-weight: 700; }

  .field-note-prose :global(h2),
  .field-note-prose :global(h3) {
    margin: 40px 0 16px;
    font: 700 20px/1.25 var(--font-sans);
    letter-spacing: -.01em;
  }

  .field-note-prose :global(ul),
  .field-note-prose :global(ol) {
    padding-left: 1.25rem;
  }

  .field-note-article :global(.field-note-figure) {
    width: calc(100vw - 80px);
    margin: 24px 0 24px calc(-50vw + 28px);
  }

  .field-note-article :global(.field-note-figure img) {
    display: block;
    width: 100%;
  }

  .field-note-article :global(.field-note-figure figcaption) {
    margin-top: 12px;
    font: 500 14px/1.35 var(--font-mono);
  }

  .field-note-navigation {
    position: relative;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 77px;
    row-gap: 24px;
    padding: 40px;
    border-top: 1px solid color-mix(in srgb, #090909 20%, transparent);
  }

  .field-note-nav-center {
    position: absolute;
    top: 40px;
    left: 50%;
    transform: translateX(-50%);
    text-align: center;
  }

  .field-note-nav-center a,
  .field-note-nav-link {
    color: #090909;
    font: 400 16px/1.3 var(--font-sans);
    text-decoration: none;
  }

  .field-note-nav-link {
    display: inline-grid;
    gap: 6px;
  }

  .field-note-nav-link > span:last-child {
    font-family: var(--font-serif);
  }

  .field-note-nav-link:hover,
  .field-note-nav-link:focus-visible,
  .field-note-nav-center a:hover,
  .field-note-nav-center a:focus-visible {
    color: var(--palette-meadow);
  }

  .field-note-nav-label {
    font-family: var(--font-mono);
    font-size: 13px;
  }

  .field-note-nav-side-next {
    display: flex;
    justify-content: flex-end;
  }

  .field-note-nav-link-next { text-align: right; }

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
    color: #5a5656;
    font: 400 16px/1.25 var(--font-mono);
  }

  .footer-links {
    display: grid;
    grid-template-columns: 160px 180px;
  }

  .footer-group a {
    color: #090909;
    font: 400 20px/1.25 var(--font-sans);
    text-decoration: none;
  }

  .contact-links {
    display: flex;
    flex-direction: column;
  }

  @media (max-width: 900px) {
    .field-note-site-header { padding: 28px 24px; }

    .field-note-layout {
      grid-template-columns: 1fr;
      margin-top: 72px;
    }

    .field-note-article { padding: 0 24px; }

    .field-note-heading { top: 62px; }

    .field-note-subtitle { font-size: 19px; }

    .field-note-body {
      grid-template-columns: 1fr;
      gap: 16px;
      margin: 32px 0 0;
    }

    .field-note-meta-column {
      display: contents;
    }

    .field-note-meta-column time {
      top: 166px;
      padding: 0;
    }

    .field-note-category {
      grid-row: 2;
      width: fit-content;
      margin-top: -4px;
      font-size: 12px;
    }

    .field-note-prose { grid-row: 3; }

    .field-note-article :global(.field-note-figure) {
      width: 100%;
      margin: 24px 0;
    }

    .field-note-prose { max-width: 42rem; }

    .field-note-navigation {
      grid-template-columns: 1fr;
      padding: 32px 24px;
    }

    .field-note-nav-center {
      position: static;
      transform: none;
      text-align: left;
    }

    .field-note-nav-side-next { display: block; }
    .field-note-nav-link-next { text-align: left; }

    footer {
      padding: 40px 24px 48px;
      flex-wrap: wrap;
      gap: 40px;
    }
  }
</style>
