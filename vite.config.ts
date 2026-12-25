import { defineConfig } from 'vite';
import { projectBase } from './src/project-base.ts';

export default defineConfig({
  base: projectBase(process.env.GITHUB_REPOSITORY, process.env.PAGES_BASE_PATH || undefined),
});
