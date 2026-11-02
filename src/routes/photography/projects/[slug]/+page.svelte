<script>
  import PhotoSlideshow from '$lib/components/PhotoSlideshow.svelte';
  import { projects } from '$lib/photography';
  import { site } from '$lib/site';

  let { data } = $props();
  const project = $derived(data.project);
</script>

<svelte:head>
  <title>{project.title} | Photography | {site.title}</title>
  <meta name="description" content={project.description} />
</svelte:head>

<section class="project">
  <PhotoSlideshow
    photos={project.photos}
    projectItems={projects}
    projectTitle={project.title}
    description={project.description}
    caption
    allowGrid
  />
</section>

<style>
  .project {
    width: 100%;
    height: 100%;
  }
</style>
