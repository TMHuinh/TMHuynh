import { DOCUMENT } from '@angular/common';
import { Injectable, effect, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { profile } from '../core/profile';
import { SiteService } from './site.service';
import { languages } from '../core/urls';

declare const PORTFOLIO_ORIGIN: string;

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly document = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly title = inject(Title);
  private readonly site = inject(SiteService);
  private readonly origin = typeof PORTFOLIO_ORIGIN === 'string' ? PORTFOLIO_ORIGIN : '';

  constructor() {
    effect(() => {
      const site = this.site;
      if (!site.ready()) return;
      const language = site.language();
      const page = site.page();
      const project = site.project();
      const heading = site.title();
      const title = page === 'home' ? profile.name + ' | ' + heading : heading + ' | ' + profile.name;
      const description = site.description();
      const indexable = Boolean(this.origin) && page !== 'missing';
      const url = this.origin + site.localizedUrl(language);

      this.document.documentElement.lang = language;
      this.title.setTitle(title);
      this.meta.updateTag({ name: 'description', content: description });
      this.meta.updateTag({ name: 'robots', content: indexable ? 'index, follow' : 'noindex, follow' });
      this.meta.updateTag({ property: 'og:type', content: page === 'detail' ? 'article' : 'website' });
      this.meta.updateTag({ property: 'og:site_name', content: profile.name });
      this.meta.updateTag({ property: 'og:locale', content: language === 'vi' ? 'vi_VN' : 'en_US' });
      this.meta.updateTag({ property: 'og:title', content: title });
      this.meta.updateTag({ property: 'og:description', content: description });
      this.meta.updateTag({ name: 'twitter:card', content: indexable ? 'summary_large_image' : 'summary' });
      this.meta.updateTag({ name: 'twitter:title', content: title });
      this.meta.updateTag({ name: 'twitter:description', content: description });

      this.document.head.querySelectorAll('[data-portfolio-seo]').forEach(element => element.parentNode?.removeChild(element));
      if (!indexable) {
        for (const selector of ["property='og:url'", "property='og:image'", "property='og:image:alt'", "name='twitter:image'"]) {
          this.meta.removeTag(selector);
        }
        return;
      }

      const image = this.origin + (project?.image ?? '/assets/social.png');
      const imageAlt = project?.image ? site.text().PROJECTS[project.slug].imageAlt : profile.name + ' · ' + profile.role;
      this.meta.updateTag({ property: 'og:url', content: url });
      this.meta.updateTag({ property: 'og:image', content: image });
      this.meta.updateTag({ property: 'og:image:alt', content: imageAlt });
      this.meta.updateTag({ name: 'twitter:image', content: image });
      this.link('canonical', url);
      for (const locale of languages) this.link('alternate', this.origin + site.localizedUrl(locale), locale);
      this.link('alternate', this.origin + site.localizedUrl('vi'), 'x-default');

      const person = {
        '@type': 'Person',
        '@id': this.origin + '/vi#person',
        name: profile.name,
        jobTitle: profile.role,
        url: this.origin + '/vi',
        sameAs: [profile.github, profile.linkedin],
      };
      const data = {
        '@context': 'https://schema.org',
        '@type': page === 'detail' ? 'WebPage' : page === 'about' || page === 'home' ? 'ProfilePage' : 'WebPage',
        name: heading,
        description,
        url,
        inLanguage: language,
        mainEntity: project && page === 'detail'
          ? { '@type': 'CreativeWork', name: project.name, description, url, image, sameAs: project.repositories.map(repo => repo.url) }
          : person,
      };
      const script = this.document.createElement('script');
      script.setAttribute('type', 'application/ld+json');
      script.setAttribute('data-portfolio-seo', '');
      script.textContent = JSON.stringify(data).replace(/</g, '\\u003c');
      this.document.head.appendChild(script);
    });
  }

  private link(rel: string, href: string, hreflang?: string): void {
    const link = this.document.createElement('link');
    link.setAttribute('rel', rel);
    link.setAttribute('href', href);
    if (hreflang) link.setAttribute('hreflang', hreflang);
    link.setAttribute('data-portfolio-seo', '');
    this.document.head.appendChild(link);
  }
}
