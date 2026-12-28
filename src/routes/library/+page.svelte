<script>
  import SiteHeader from '$lib/components/SiteHeader.svelte';
  import books from '$lib/books.json';

  const categories = [
    { value: 'all', label: 'All' },
    { value: 'fiction', label: 'Fiction' },
    { value: 'nonfiction', label: 'Non-fiction' }
  ];

  let query = $state('');
  let category = $state('all');

  const filteredBooks = $derived(
    books.filter((book) => {
      const matchesCategory = category === 'all' || book.category === category;
      const term = query.trim().toLocaleLowerCase();
      const matchesQuery = !term || `${book.title} ${book.author}`.toLocaleLowerCase().includes(term);
      return matchesCategory && matchesQuery;
    })
  );

  const groupedBooks = $derived.by(() => {
    const groups = new Map();

    for (const book of filteredBooks) {
      const letter = book.title.charAt(0).toLocaleUpperCase();
      if (!groups.has(letter)) groups.set(letter, []);
      groups.get(letter).push(book);
    }

    return [...groups.entries()];
  });
</script>

<svelte:head>
  <title>Library · Galuh Sahid</title>
  <meta name="description" content="A catalogue of books on Galuh Sahid’s shelves in Berlin." />
</svelte:head>

<div class="library-page">
  <SiteHeader title="Library" />

  <main class="library-layout">
    <header class="library-intro">
      <p>
        This is a list of books we have physical copies of at home. If we know each other and
        you’re based in Berlin, feel free to reach out if you’d like to borrow one.
      </p>
    </header>

    <section class="catalogue" aria-label="Bookshelf catalogue">
      <div class="catalogue-controls">
        <nav class="category-filter" aria-label="Filter by category">
          {#each categories as item}
            <button
              type="button"
              class:active={category === item.value}
              aria-pressed={category === item.value}
              onclick={() => (category = item.value)}
            >{item.label}</button>
          {/each}
        </nav>

        <label class="search">
          <span class="sr-only">Search the bookshelf</span>
          <input type="search" placeholder="Search by title or author" bind:value={query} />
          <span class="result-count">{filteredBooks.length}</span>
        </label>
      </div>

      {#if groupedBooks.length}
        <div class="book-groups" aria-live="polite">
          {#each groupedBooks as [letter, group]}
            <section class="letter-group" aria-labelledby={`letter-${letter}`}>
              <h2 id={`letter-${letter}`}>{letter}</h2>
              <ol>
                {#each group as book}
                  <li>
                    <span class="book-title">{book.title}</span>
                    <span class="book-author">{book.author}</span>
                    <span class="book-status">{book.status === 'lent' ? 'Lent' : ''}</span>
                    {#if book.coverUrl}
                      <span class="cover-preview" aria-hidden="true">
                        <img src={book.coverUrl} alt="" loading="lazy" />
                      </span>
                    {/if}
                  </li>
                {/each}
              </ol>
            </section>
          {/each}
        </div>
      {:else}
        <p class="empty-state">No books match that search.</p>
      {/if}
    </section>
  </main>
</div>

<style>
  :global(html),
  :global(body) {
    background: var(--palette-porcelain);
  }

  :global(body) {
    color: #11110f;
  }

  .library-page {
    min-height: 100dvh;
    background: var(--palette-porcelain);
  }

  .library-layout {
    max-width: 760px;
    margin: 0 auto;
    padding: 112px 40px 120px;
  }

  .library-intro {
    margin-bottom: 82px;
  }

  .category-filter button,
  .result-count,
  .book-status {
    font-family: var(--font-mono);
  }

  .library-intro > p {
    max-width: 590px;
    margin: 0;
    font: 400 17px/1.55 var(--font-serif);
  }

  .catalogue-controls {
    padding-top: 5px;
  }

  .category-filter {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    margin-bottom: 36px;
  }

  .category-filter button {
    position: relative;
    padding: 0 0 5px;
    border: 0;
    border-bottom: 1px solid transparent;
    background: none;
    color: #74716a;
    font-size: 12px;
    letter-spacing: .07em;
    text-transform: uppercase;
  }

  .category-filter button:hover,
  .category-filter button:focus-visible,
  .category-filter button.active {
    border-bottom-color: currentColor;
    color: #11110f;
  }

  .category-filter button:focus-visible,
  .search input:focus-visible {
    outline: 2px solid var(--palette-grove);
    outline-offset: 4px;
  }

  .search {
    display: grid;
    grid-template-columns: 1fr auto;
    align-items: center;
    border-bottom: 1px solid rgba(17, 17, 15, .55);
  }

  .search input {
    width: 100%;
    padding: 11px 0 13px;
    border: 0;
    background: transparent;
    color: #11110f;
    font: 400 18px/1.4 var(--font-serif);
  }

  .search input::placeholder {
    color: #8a867e;
  }

  .search input:focus {
    border: 0;
    outline: none;
  }

  .result-count {
    color: #74716a;
    font-size: 12px;
  }

  .book-groups {
    margin-top: 70px;
  }

  .letter-group {
    display: grid;
    grid-template-columns: 52px 1fr;
    border-top: 1px solid rgba(17, 17, 15, .18);
  }

  .letter-group h2 {
    padding-top: 17px;
    font: 500 14px/1.3 var(--font-sans);
  }

  .letter-group ol {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .letter-group li {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1.5fr) minmax(150px, 1fr) 44px;
    gap: 24px;
    align-items: baseline;
    padding: 15px 0 16px;
    border-bottom: 1px solid rgba(17, 17, 15, .12);
  }

  .book-title,
  .book-author {
    font: 400 17px/1.35 var(--font-serif);
  }

  .book-author {
    color: #5f5c56;
  }

  .book-status {
    color: var(--palette-vermilion);
    font-size: 10px;
    letter-spacing: .08em;
    text-align: right;
    text-transform: uppercase;
  }

  .cover-preview {
    position: fixed;
    top: 50%;
    right: max(32px, calc((100vw - 1220px) / 2));
    z-index: 20;
    display: grid;
    width: 176px;
    height: 264px;
    padding: 10px;
    place-items: center;
    background: #f0ede5;
    opacity: 0;
    transform: translateY(calc(-50% + 8px));
    transition: opacity 120ms ease, transform 160ms ease;
    pointer-events: none;
  }

  .cover-preview img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  .letter-group li:hover .cover-preview {
    opacity: 1;
    transform: translateY(-50%);
  }

  .empty-state {
    margin-top: 70px;
    padding-top: 18px;
    border-top: 1px solid rgba(17, 17, 15, .18);
    color: #74716a;
    font: 400 17px/1.5 var(--font-serif);
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  @media (max-width: 800px) {
    .library-layout {
      display: block;
      padding: 72px 24px 80px;
    }

    .library-intro {
      margin-bottom: 72px;
    }

    .library-intro > p {
      max-width: 540px;
    }

    .category-filter {
      gap: 18px;
      margin-bottom: 28px;
    }

    .book-groups {
      margin-top: 54px;
    }

    .letter-group {
      display: block;
    }

    .letter-group h2 {
      padding: 16px 0 6px;
    }

    .letter-group li {
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 4px 16px;
      padding: 13px 0 14px;
    }

    .book-title {
      grid-column: 1;
    }

    .book-author {
      grid-column: 1;
      color: #74716a;
      font-size: 15px;
    }

    .book-status {
      grid-column: 2;
      grid-row: 1 / span 2;
      align-self: center;
    }
  }

  @media (max-width: 1120px), (hover: none) {
    .cover-preview {
      display: none;
    }
  }
</style>
