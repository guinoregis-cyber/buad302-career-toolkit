// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { satteri } from '@astrojs/markdown-satteri';
import { playbookSections } from './src/lib/playbook-sections.mjs';

// Zero-maintenance setup:
// - The built site goes into /docs and is committed to the repo.
// - GitHub Pages serves /docs directly ("Deploy from a branch"), so no
//   build service, GitHub Action or dependency has to keep working after launch.
export default defineConfig({
  site: 'https://guinoregis-cyber.github.io',
  base: '/buad302-career-toolkit',
  outDir: './docs',
  trailingSlash: 'always',
  integrations: [mdx()],
  // playbookSections wraps playbook sections for styling. Changes structure only, never wording.
  markdown: { processor: satteri({ hastPlugins: [playbookSections] }) },
});
