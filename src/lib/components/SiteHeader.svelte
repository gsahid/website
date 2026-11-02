<script>
  let { title = '', overlay = false, inverse = false } = $props();
</script>

<header class:is-overlay={overlay} class:inverse class="site-header">
  <a class="site-header-name" href="/">Galuh Sahid</a>
  {#if title}
    <h1 class="site-header-title">{title}</h1>
  {/if}
</header>

<style>
  .site-header {
    position: relative;
    z-index: 10;
    display: flex;
    width: 100%;
    align-items: baseline;
    justify-content: space-between;
    gap: 24px;
    padding: 39px 40px;
    color: #090909;
  }

  .site-header.is-overlay {
    position: absolute;
    inset: 0 0 auto;
  }

  .site-header.inverse {
    color: #fff;
    text-shadow: 0 1px 18px rgba(0, 0, 0, .32);
  }

  .site-header-name,
  .site-header-title {
    margin: 0;
    color: inherit;
    font: 700 25px/1.2 var(--font-sans);
    letter-spacing: 0;
    text-decoration: none;
  }

  .site-header-title {
    text-align: right;
  }

  @media (max-width: 700px) {
    .site-header {
      padding: 28px 24px;
    }

    .site-header-name,
    .site-header-title {
      font-size: 21px;
    }
  }
</style>
