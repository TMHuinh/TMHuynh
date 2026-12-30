import { DOCUMENT } from '@angular/common';
import { Injectable, computed, inject, signal } from '@angular/core';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import en from '../../../public/assets/i18n/en.json';
import vi from '../../../public/assets/i18n/vi.json';
import { profile } from '../core/profile';
import { projects } from '../core/projects';
import { pageUrl, type Language, type Page } from '../core/urls';

interface View {
  language: Language;
  page: Page;
  slug?: string;
}

function activeView(root: ActivatedRouteSnapshot, initialLanguage: Language = 'vi'): View {
  let route = root;
  while (route.firstChild) route = route.firstChild;
  const slug = route.paramMap.get('slug') ?? undefined;
  const page = (route.data['page'] ?? 'home') as Page;
  return {
    language: (route.data['language'] as Language | undefined) ?? initialLanguage,
    page: page === 'detail' && !projects.some(project => project.slug === slug) ? 'missing' : page,
    slug,
  };
}

@Injectable({ providedIn: 'root' })
export class SiteService {
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
  private readonly view = signal(activeView(
    this.router.routerState.snapshot.root,
    this.document.documentElement.lang === 'en' ? 'en' : 'vi',
  ));
  private readonly navigationReady = signal(this.router.navigated);
  readonly ready = this.navigationReady.asReadonly();
  readonly language = computed(() => this.view().language);
  readonly page = computed(() => this.view().page);
  readonly text = computed<typeof vi>(() => this.language() === 'en' ? en : vi);
  readonly project = computed(() => projects.find(item => item.slug === this.view().slug));
  readonly opposite = computed(() => this.language() === 'en' ? 'vi' : 'en');
  readonly translationUrl = computed(() => pageUrl(this.opposite(), this.page(), this.view().slug));
  readonly title = computed(() => {
    const page = this.page();
    if (page === 'detail') return this.project()?.name ?? this.text().NOT_FOUND_PAGE.missing;
    if (page === 'missing') return this.text().NOT_FOUND_PAGE.missing;
    return page === 'home' ? profile.role : this.text().HEADER.nav[page];
  });
  readonly description = computed(() => {
    const page = this.page();
    if (page === 'missing') return this.text().NOT_FOUND_PAGE.missingDescription;
    if (page === 'detail') {
      const project = this.project();
      return project ? this.text().PROJECTS[project.slug].summary : this.text().NOT_FOUND_PAGE.missingDescription;
    }
    return this.text().SEO.descriptions[page];
  });

  constructor() {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.view.set(activeView(this.router.routerState.snapshot.root));
        this.navigationReady.set(true);
        this.document.documentElement.lang = this.language();
        const window = this.document.defaultView;
        try {
          window?.localStorage.setItem('portfolio-language', this.language());
        } catch {
          // A blocked storage API still permits language selection through URLs.
        }
      }
    });
  }

  url(page: Page, slug?: string): string {
    return pageUrl(this.language(), page, slug);
  }

  localizedUrl(language: Language): string {
    return pageUrl(language, this.page(), this.view().slug);
  }
}
