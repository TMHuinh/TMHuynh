import { RenderMode, ServerRoute } from '@angular/ssr';
import { projects } from './core/projects';
import { languages, navigation, pageUrl, segment } from './core/urls';

export const serverRoutes: ServerRoute[] = [
  ...languages.flatMap(language => [
    ...navigation.map(page => ({
      path: pageUrl(language, page).slice(1),
      renderMode: RenderMode.Prerender as const,
    })),
    { path: language + '/404', renderMode: RenderMode.Prerender as const },
    {
      path: language + '/' + segment[language].projects + '/:slug',
      renderMode: RenderMode.Prerender as const,
      getPrerenderParams: async () => projects.map(({ slug }) => ({ slug })),
    },
  ]),
  { path: '**', renderMode: RenderMode.Client },
];
