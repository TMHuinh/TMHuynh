import { DOCUMENT } from '@angular/common';
import { inject } from '@angular/core';
import { RedirectFunction, Route, Routes } from '@angular/router';
import { languages, navigation, segment, type Page, type Section } from './core/urls';

const pages = {
  home: () => import('./pages/home/home').then(module => module.Home),
  about: () => import('./pages/about/about').then(module => module.About),
  experience: () => import('./pages/experience/experience').then(module => module.Experience),
  projects: () => import('./pages/projects/projects').then(module => module.Projects),
  skills: () => import('./pages/skills/skills').then(module => module.Skills),
  contact: () => import('./pages/contact/contact').then(module => module.Contact),
} satisfies Record<Section, NonNullable<Route['loadComponent']>>;

const missing = () => import('./pages/missing/missing').then(module => module.Missing);

const preferredHome: RedirectFunction = () => {
  try {
    const persisted = inject(DOCUMENT).defaultView?.localStorage.getItem('portfolio-language');
    return persisted === 'en' ? '/en' : '/vi';
  } catch {
    return '/vi';
  }
};

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: preferredHome },
  ...languages.map(language => ({
    path: language,
    children: [
      { path: segment[language].projects + '/:slug', loadComponent: () => import('./pages/project-detail/project-detail').then(module => module.ProjectDetail), data: { page: 'detail' satisfies Page, language } },
      ...navigation.map(page => ({ path: segment[language][page], pathMatch: 'full' as const, loadComponent: pages[page], data: { page, language } })),
      { path: '404', loadComponent: missing, data: { page: 'missing' satisfies Page, language } },
      { path: '**', loadComponent: missing, data: { page: 'missing' satisfies Page, language } },
    ],
  })),
  { path: '**', loadComponent: missing, data: { page: 'missing' satisfies Page, language: 'vi' } },
];
