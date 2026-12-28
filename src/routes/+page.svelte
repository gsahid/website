<script>
  import SiteHeader from '$lib/components/SiteHeader.svelte';
  import { contactLinks, experience } from '$lib/site';
  import talks from '../_data/talks.json';

  let { data } = $props();
  const writings = $derived(data.writings);

  let activePanel = $state(null);

  const activatePanel = (panel) => {
    activePanel = panel;
  };

  const clearPanel = (panel) => {
    if (activePanel === panel) activePanel = null;
  };
</script>

<svelte:head>
  <title>Galuh Sahid</title>
</svelte:head>

<div class="home">
  <SiteHeader overlay />
  <main class="home-main">
    <section class="home-left">
      <div class="copy">
        <p class="lede">
          I build AI systems, <a class="activity activity-photo" href="/photography" onmouseenter={() => activatePanel('photo')} onmouseleave={() => clearPanel('photo')} onfocus={() => activatePanel('photo')} onblur={() => clearPanel('photo')}>take photographs <span class="activity-arrow" aria-hidden="true">›</span></a>, <a class="activity activity-sketch" href="/sketches" onmouseenter={() => activatePanel('sketch')} onmouseleave={() => clearPanel('sketch')} onfocus={() => activatePanel('sketch')} onblur={() => clearPanel('sketch')}>sketch <span class="activity-arrow" aria-hidden="true">›</span></a>, and <button type="button" class="activity activity-writing" onclick={() => activePanel = activePanel === 'writing' ? null : 'writing'}>write <span class="activity-arrow" aria-hidden="true">›</span></button> about places, books, technology, and everyday life. Currently living in Berlin, previously Jakarta and Singapore.
        </p>

        <p>
          These days, I build tools to evaluate conversational AI agents. Before that, I wrangled data pipelines for Twitter’s Trends &amp; Events, worked on NLP and computer vision for content moderation, and developed Bayesian models for fraud detection systems, among others. <button type="button" class="panel-trigger panel-trigger-work" onclick={() => activePanel = activePanel === 'work' ? null : 'work'}>Work experience ›</button>
        </p>

        <p>
          Beyond engineering, I&apos;ve spent time contributing to more inclusive tech communities. I co-hosted <a href="https://kartiniteknologi.id">Kartini Teknologi</a>, served as a <a href="https://developers.google.com/community/experts/directory/profile/profile-galuh_tunggadewi_sahid">Google Developer Expert in Machine Learning</a>, co-organized <a href="https://globaldiversitycfpday.com/">Global Diversity CFP Day</a> in Jakarta, and volunteered with organizations including <a href="https://redi-school.org">ReDI School</a> and <a href="https://Aidha.org">Aidha</a>. I’ve also given 20+ tech talks across the world, mainly on machine learning and Python. <button type="button" class="panel-trigger panel-trigger-talks" onmouseenter={() => activatePanel('talk-preview')} onmouseleave={() => clearPanel('talk-preview')} onfocus={() => activatePanel('talk-preview')} onblur={() => clearPanel('talk-preview')} onclick={() => activePanel = activePanel === 'talks' ? null : 'talks'}>List of talks ›</button>
        </p>

        <p>
          Elsewhere, I’m an avid <a href="https://galuhsahid.com/library">reader</a>, <a href="/sketches">urban sketcher</a>, and <a href="/photography">street photographer</a>. My photography has been exhibited in Jakarta and <a href="https://www.mspfestival.com/cafe-leo">Montreal</a> and published in <a href="https://www.eyeshotstreetphotography.com/shop/magazines/no-mans-land-18">Eyeshot Magazine</a>. I also enjoy spending time outdoors and <a href="/field-notes">writing field notes from my journeys</a>.
        </p>
      </div>
    </section>

    <div class="panel-stage">
      <aside class:visible={activePanel === 'work'} class="panel panel-scroll panel-work" aria-hidden={activePanel !== 'work'}>
        <div class="panel-scroll-content">
          <div class="panel-header">
            <h2>Work experience</h2>
            <button class="panel-close" type="button" aria-label="Close work experience panel" onclick={() => activePanel = null}>×</button>
          </div>
          <div class="panel-list">
            {#each experience as item}
              <article><div class="period">{item.period}</div><p>{item.role} at <strong>{item.company}</strong></p></article>
            {/each}
          </div>
        </div>
      </aside>

      <aside class:visible={activePanel === 'talks'} class="panel panel-scroll panel-talks" aria-hidden={activePanel !== 'talks'}>
        <div class="panel-scroll-content">
          <div class="panel-header">
            <h2>List of talks</h2>
            <button class="panel-close" type="button" aria-label="Close talks panel" onclick={() => activePanel = null}>×</button>
          </div>
          <p class="talks-intro">
            For a complete list of talks and presentation decks, visit
            <a href="https://www.merantix-aicampus.com/event/the-full-ai-stack">Speaker Deck</a>.
          </p>
          <div class="panel-list talks-list">
            {#each talks as item}
              <article><div class="period">{item.year}</div>{#if item.href}<a href={item.href}>{item.title}, {item.event}</a>{:else}<p>{item.title}, {item.event}</p>{/if}</article>
            {/each}
          </div>
        </div>
      </aside>

      <aside class:visible={activePanel === 'writing'} class="panel panel-scroll panel-writing" aria-hidden={activePanel !== 'writing'}>
        <div class="panel-scroll-content">
          <div class="panel-header">
            <h2>Writings</h2>
            <button class="panel-close" type="button" aria-label="Close writings panel" onclick={() => activePanel = null}>×</button>
          </div>
          <p class="writings-intro">
            For more travel writing and visual journals, visit <a href="/field-notes/">Field Notes</a>.
          </p>
          <div class="panel-list writings-list">
            {#each writings as item}<article><div class="period">{item.dateLabel}</div><a href={item.url}>{item.title}</a></article>{/each}
          </div>
        </div>
      </aside>

      <aside class:visible={activePanel === 'sketch'} class="media-preview sketch-preview" aria-hidden={activePanel !== 'sketch'}>
        <img src="/assets/images/home/mongolia-sketching-2026.png" alt="Sketching outdoors in Mongolia" />
        <p>Mongolia, 2026</p>
      </aside>

      <aside class:visible={activePanel === 'photo'} class="media-preview photo-preview" aria-hidden={activePanel !== 'photo'}>
        <img src="/assets/images/home/karachi-2023.png" alt="A street scene in Karachi" />
        <p>Karachi, 2023. Photo by Maciej Dakowicz</p>
      </aside>

      <aside class:visible={activePanel === 'talk-preview'} class="media-preview talk-preview" aria-hidden={activePanel !== 'talk-preview'}>
        <img src="/assets/images/home/scotlandjs-2018.png" alt="Speaking at ScotlandJS in 2018" />
        <p>ScotlandJS, 2018</p>
      </aside>
    </div>
  </main>

  <footer>
    <div class="footer-group pages"><span>Pages</span><div class="footer-links"><button type="button" onclick={() => activatePanel('work')}>Work</button><a href="/sketches">Sketches</a><button type="button" onclick={() => activatePanel('talks')}>Talks</button><a href="/photography">Photography</a><button type="button" onclick={() => activatePanel('writing')}>Writings</button><a href="/field-notes">Field Notes</a><a href="/library">Library</a></div></div>
    <div class="footer-group"><span>Contact</span><div class="contact-links">{#each contactLinks as link}<a href={link.href}>{link.label}</a>{/each}</div></div>
  </footer>
</div>

<style>
  :global(html), :global(body) { background: var(--palette-porcelain); overscroll-behavior-y: none; scrollbar-width: none; }
  :global(body) { color: #090909; }
  :global(::-webkit-scrollbar) { width: 0; height: 0; }
  .home { min-height: 100dvh; display: flex; flex-direction: column; background: var(--palette-porcelain); }
  .home-main { flex: 1 0 auto; display: grid; grid-template-columns: 1fr 1fr; position: relative; background: var(--palette-porcelain); }
  .home-left { min-width: 0; padding: 39px 40px 80px; }
  .copy { position: relative; z-index: 2; width: 510px; max-width: 100%; margin-top: 160px; }
  .copy p { margin: 0 0 25px; font: 400 17px/1.48 var(--font-serif); color: #090909; }
  .copy .lede { margin-bottom: 25px; font: 500 20px/1.3 var(--font-sans); }
  .copy a:not(.activity) { color: inherit; text-decoration-line: underline; text-decoration-color: var(--palette-meadow); text-decoration-thickness: 2px; text-underline-offset: 4px; transition: color .16s ease; }
  .copy a:not(.activity):is(:hover, :focus-visible) { color: var(--palette-meadow); }
  .activity { position: relative; padding: 0; border: 0; background: none; color: inherit; font: inherit; font-weight: 700; text-decoration: none; cursor: pointer; transition: color .16s ease; }
  .activity-arrow { display: inline-block; margin-left: .12em; font: inherit; }
  .activity::after { content: ''; position: absolute; left: -2px; right: -7px; bottom: -2px; height: 8px; background-repeat: no-repeat; background-size: 100% 100%; opacity: 0; transform: scaleX(.4); transform-origin: left; transition: .16s ease; }
  .activity:hover::after, .activity:focus-visible::after { opacity: 1; transform: scaleX(1); }
  .activity-photo:is(:hover, :focus-visible), .activity-sketch:is(:hover, :focus-visible) { color: var(--palette-vermilion); }
  .activity-writing:is(:hover, :focus-visible) { color: var(--palette-lilac); }
  .activity-photo::after { background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 12' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M2 8c33-8 75 4 112-2 28-5 45 2 64-3' fill='none' stroke='%23FE4629' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E"); }
  .activity-sketch::after { background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 90 12' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M2 9c20-9 48 3 86-4' fill='none' stroke='%23FE4629' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E"); }
  .activity-writing::after { background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 90 12' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M2 8c20-7 48 4 86-3' fill='none' stroke='%23FEC7FF' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E"); }
  .panel-trigger { position: relative; padding: 0; border: 0; background: transparent; color: inherit; font: 700 17px/1.35 var(--font-sans); cursor: pointer; }
  .panel-trigger::after { content: ''; position: absolute; left: -2px; right: -7px; bottom: -2px; height: 8px; background-repeat: no-repeat; background-size: 100% 100%; opacity: 0; transform: scaleX(.4); transform-origin: left; transition: .16s ease; }
  .panel-trigger:hover::after, .panel-trigger:focus-visible::after { opacity: 1; transform: scaleX(1); }
  .panel-trigger-work::after { background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 12' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M2 8c33-8 75 4 112-2 28-5 45 2 64-3' fill='none' stroke='%23006133' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E"); }
  .panel-trigger-talks::after { background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 12' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M2 8c33-8 75 4 112-2 28-5 45 2 64-3' fill='none' stroke='%23FFD1B2' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E"); }
  .panel-trigger-work:hover, .panel-trigger-work:focus-visible { color: var(--palette-grove); }
  .panel-trigger-talks:hover, .panel-trigger-talks:focus-visible { color: var(--palette-apricot); }
  .panel-stage { position: relative; align-self: stretch; }
  .panel { position: absolute; inset: 0; z-index: 2; padding: 229px 47px 56px; opacity: 0; visibility: hidden; transition: opacity .2s ease; }
  .panel.visible, .media-preview.visible { opacity: 1; visibility: visible; transform: none; }
  .panel:not(.visible) .panel-scroll-content { display: none; }
  .panel h2 { margin: 0; font: 700 20px/1.2 var(--font-sans); }
  .panel-scroll { padding: 0; overflow: visible; }
  .panel-talks.visible { position: relative; inset: auto; min-height: 100%; }
  .panel-scroll-content { padding: 190px 47px 56px; }
  .panel-header { position: sticky; top: 0; z-index: 3; display: flex; align-items: center; justify-content: space-between; gap: 24px; margin: 0 -47px 101px; padding: 28px 35px 16px 47px; background: inherit; }
  .panel-close { display: grid; flex: 0 0 44px; width: 44px; height: 44px; padding: 0; place-items: center; border: 0; background: transparent; color: inherit; font: 300 32px/1 var(--font-sans); cursor: pointer; }
  .panel-close:hover { opacity: .6; }
  .panel-close:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
  .panel-work { background: var(--palette-grove); color: white; }
  .panel-work .panel-header { background: var(--palette-grove); }
  .panel-work h2 { color: #fff; }
  .panel-talks { background: var(--palette-apricot); }
  .panel-talks .panel-header { background: var(--palette-apricot); }
  .panel-writing {
    background: var(--palette-lilac);
    overflow-y: auto;
    scrollbar-width: none;
  }
  .panel-writing::-webkit-scrollbar { width: 0; height: 0; }
  .panel-writing .panel-header { background: var(--palette-lilac); }
  .panel-list { display: grid; gap: 24px; }
  .panel-list article, .panel-list p { margin: 0; font: 400 17px/1.42 var(--font-serif); color: inherit; }
  .panel-list a { color: inherit; }
  .period { font: 500 14px/1.4 var(--font-mono); }
  .talks-list { gap: 24px; max-width: 500px; }
  .talks-intro,
  .writings-intro {
    max-width: 420px;
    margin: 0 0 40px;
    font: 400 14px/1.45 var(--font-sans);
  }
  .talks-intro a,
  .writings-intro a {
    color: inherit;
    font-weight: 600;
    text-underline-offset: 3px;
  }
  .writings-list { gap: 24px; }
  .writings-list a { color: inherit; }
  .media-preview { position: absolute; z-index: 2; opacity: 0; visibility: hidden; transform: translateY(8px); transition: .18s ease; pointer-events: none; }
  .media-preview img { width: 504px; max-height: 337px; object-fit: cover; }
  .media-preview p { margin: 7px 0 0; font: 500 14px/1.3 var(--font-mono); color: #090909; }
  .photo-preview { left: 9px; top: 163px; }
  .sketch-preview { left: 90px; top: 410px; }
  .sketch-preview img { width: 330px; max-height: 300px; object-fit: contain; }
  .talk-preview { left: 120px; top: 530px; }
  .talk-preview img { width: 330px; height: 330px; object-fit: cover; }
  footer { min-height: 220px; padding: 52px 40px; display: flex; gap: 77px; background: var(--palette-meadow); }
  .footer-group { min-width: 175px; }
  .footer-group > span { display: block; margin-bottom: 14px; color: #5A5656; font: 400 16px/1.25 var(--font-mono); }
  .footer-links { display: grid; grid-template-columns: 160px 180px; }
  .footer-group a, .footer-group button { padding: 0; border: 0; background: none; color: #090909; font: 400 20px/1.25 var(--font-sans); text-align: left; text-decoration: none; }
  .contact-links { display: flex; flex-direction: column; }
  @media (max-width: 800px) {
    .home-main { min-height: auto; display: block; }
    .home-left { padding: 28px 24px 64px; }
    .copy { width: 100%; margin-top: 96px; }
    .copy .lede { font-size: 19px; }
    .panel-stage { position: static; height: 0; overflow: visible; }
    .panel { position: fixed; inset: auto 0 0; max-height: 78vh; overflow: auto; padding: 32px 24px 40px; transform: translateY(18px); box-shadow: 0 -8px 40px rgba(0,0,0,.12); }
    .panel-scroll { max-height: 78vh; padding: 0; }
    .panel-scroll.visible { position: fixed; inset: auto 0 0; min-height: 0; }
    .panel-scroll-content { padding: 0 24px 40px; }
    .panel-header { margin: 0 -24px 40px; padding: 18px 12px 14px 24px; }
    .media-preview { display: none; }
    footer { padding: 40px 24px 48px; flex-wrap: wrap; gap: 40px; }
  }
</style>
